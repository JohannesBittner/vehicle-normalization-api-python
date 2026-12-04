import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NormalizationApiService } from '../normalization-api.service';
import {ValidationDetail, VehicleRequest, VehicleResponse, VehicleType} from '../vehicle.models';
import { VEHICLE_EXAMPLES} from '../vehicle-example';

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

  loadExample(index: string): void {
    if (index === '') {
      return; // Platzhalter-Eintrag gewählt
    }
    const example = this.examples[Number(index)];
    if (!example) {
      console.error(`Beispiel mit Index ${index} nicht gefunden`);
      return;
    }
    this.form.reset(example.payload);
    this.result.set(null); 
    this.generalError.set(null);
    this.fieldErrors.set({}); 
  }

  readonly result = signal<VehicleResponse | null>(null);
  readonly loading = signal(false);
  readonly generalError = signal<string | null>(null);
  readonly fieldErrors = signal<Record<string, string>>({});

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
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
      // Format 2: dein except-Block in main.py -> einfacher String
      if (typeof detail === 'string') {
        this.generalError.set(detail);
        return;
      }
    }
    this.generalError.set(`Unerwarteter Fehler (HTTP ${error.status}).`);
  }
}