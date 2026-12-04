import { Component, signal } from '@angular/core';
import { VehicleForm } from './vehicle-form/vehicle-form';

@Component({
  imports: [VehicleForm],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}