import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NormalizationApiService } from '../normalization-api.service';
import { VEHICLE_EXAMPLES } from '../vehicle-example';
import { ValidationDetail, VehicleRequest, VehicleResponse, VehicleType } from '../vehicle.models';

@Component({
  selector: 'app-vehicle-form',
  imports: [ReactiveFormsModule],
  templateUrl: './vehicle-form.html',
  styleUrl: './vehicle-form.scss',
})
export class VehicleForm {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(NormalizationApiService);

  readonly form = this.fb.nonNullable.group({
    vehicle_type: ['car' as VehicleType, Validators.required],
    brand: ['', Validators.required],
    model: ['', Validators.required],
    vin: ['', Validators.required],
    displacement_ccm: [null as number | null, [Validators.required, Validators.min(1)]],
    power_kw: [null as number | null, [Validators.required, Validators.min(1)]],
  });

  readonly examples = VEHICLE_EXAMPLES;
  readonly result = signal<VehicleResponse | null>(null);
  readonly loading = signal(false);
  readonly generalError = signal<string | null>(null);
  readonly fieldErrors = signal<Record<string, string>>({});

  loadExample(index: string): void {
    if (index === '') {
      return; // Wählt Platzhalter-Eintrag aus
    }
    const example = this.examples[Number(index)];
    if (!example) {
      console.error(`Beispiel mit Index ${index} nicht gefunden`);
      return;
    }
    this.form.reset(example.payload);
    // Ergebnis und Fehler der vorherigen Eingabe wird zurückgesetzt, damit die neue Eingabe sauber ist.
    this.result.set(null);
    this.generalError.set(null);
    this.fieldErrors.set({});
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    // Number() verengt den Typ von "number | null" auf "number". Die required-Validatoren stellen sicher, dass hier keine leeren Felder ankommen.
    const request: VehicleRequest = {
      ...value,
      displacement_ccm: Number(value.displacement_ccm),
      power_kw: Number(value.power_kw),
    };

    this.loading.set(true);
    this.result.set(null);
    this.generalError.set(null);
    this.fieldErrors.set({});

    this.api.normalize(request).subscribe({
      next: (response) => {
        this.result.set(response);
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.handleError(error);
        this.loading.set(false);
      },
    });
  }

  private handleError(error: HttpErrorResponse): void {
    // Status 0: Der Browser hat keine Antwort bekommen (Server aus oder CORS blockiert).
    if (error.status === 0) {
      this.generalError.set('API nicht erreichbar. Läuft das Backend auf Port 8000?');
      return;
    }
    if (error.status === 422) {
      const detail: unknown = error.error?.detail;
      // Format 1: Pydantic lehnt den Request ab -> Liste mit loc/msg/type
      if (Array.isArray(detail)) {
        const known = Object.keys(this.form.controls);
        const fields: Record<string, string> = {};
        const general: string[] = [];
        for (const item of detail as ValidationDetail[]) {
          const field = String(item.loc[item.loc.length - 1]);
          if (known.includes(field)) {
            // Pydantic setzt vor eigene Fehlermeldungen "Value error, ", das stört in der Oberfläche.
            fields[field] = item.msg.replace(/^Value error, /, '');
          } else {
            general.push(item.msg);
          }
        }
        this.fieldErrors.set(fields);
        if (general.length > 0) {
          this.generalError.set(general.join(' '));
        }
        return;
      }
      // Format 2: einfacher Text aus dem except-Block in app/main.py
      if (typeof detail === 'string') {
        this.generalError.set(detail);
        return;
      }
    }
    this.generalError.set(`Unerwarteter Fehler (HTTP ${error.status}).`);
  }
}
