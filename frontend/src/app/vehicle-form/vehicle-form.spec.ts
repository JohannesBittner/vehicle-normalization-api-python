import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VehicleForm } from './vehicle-form';

describe('VehicleForm', () => {
  let component: VehicleForm;
  let fixture: ComponentFixture<VehicleForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleForm],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('füllt das Formular, wenn ein Beispiel geladen wird', () => {
    component.loadExample('0');

    const value = component.form.getRawValue();
    expect(value.brand).toBe(component.examples[0].payload.brand);
    expect(value.vehicle_type).toBe(component.examples[0].payload.vehicle_type);
  });

  it('ignoriert den Platzhalter-Eintrag im Dropdown', () => {
    component.form.patchValue({ brand: 'vw' });

    component.loadExample('');

    expect(component.form.getRawValue().brand).toBe('vw');
  });

  it('sendet nichts ab, solange Pflichtfelder fehlen', () => {
    component.onSubmit();

    expect(component.loading()).toBe(false);
    expect(component.form.touched).toBe(true);
  });
});
