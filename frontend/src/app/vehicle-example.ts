import { VehicleRequest } from './vehicle.models';

export interface VehicleExample {
  label: string;
  payload: VehicleRequest;
}

// Angelehnt an tests/sample_data.json. Aufgenommen sind nur Fälle, die das Formular überhaupt absendet: 
// Negativer Hubraum, Leistung 0 und unbekannte Fahrzeugtypen werden im Browser bzw. im Dropdown schon vorher verhindert und bleiben den Backend-Tests überlassen.
export const VEHICLE_EXAMPLES: VehicleExample[] = [
  {
    label: 'PKW: VW-Alias, unsauberes Whitespace im Modell',
    payload: { vehicle_type: 'car', brand: 'vw', model: 'golf   viii', vin: 'WVWZZZ1JZXW000001', displacement_ccm: 1984, power_kw: 150 },
  },
  {
    label: 'PKW: Rechtsformzusatz „AG“ wird entfernt',
    payload: { vehicle_type: 'car', brand: 'Volkswagen AG', model: 'golf Viii', vin: 'WVWZZZ1JZXW000003', displacement_ccm: 1984, power_kw: 150 },
  },
  {
    label: 'PKW: Mercedes mit Leerzeichen statt Bindestrich',
    payload: { vehicle_type: 'car', brand: 'Mercedes Benz', model: 'c-klasse', vin: 'WDD2050001A123456', displacement_ccm: 1497, power_kw: 110 },
  },
  {
    label: 'PKW: „skoda“ ohne Sonderzeichen',
    payload: { vehicle_type: 'car', brand: 'skoda', model: 'octavia', vin: 'TMBJJ7NE0M0000001', displacement_ccm: 1968, power_kw: 110 },
  },
  {
    label: 'PKW: kurzer Modellcode (a3 → A3)',
    payload: { vehicle_type: 'car', brand: 'audi', model: 'a3', vin: 'WAUZZZ8V9KA000001', displacement_ccm: 1498, power_kw: 110 },
  },
  {
    label: 'PKW: BMW als ausgeschriebene Langform',
    payload: { vehicle_type: 'car', brand: 'Bayerische Motoren Werke', model: '3ER', vin: 'WVWZZZ1JZXW000000', displacement_ccm: 1998, power_kw: 140 },
  },
  {
    label: 'PKW: unbekannte Marke (nur Title Case)',
    payload: { vehicle_type: 'car', brand: 'toyota', model: 'corolla', vin: 'JTDBR32E720012345', displacement_ccm: 1800, power_kw: 103 },
  },
  {
    label: 'Motorrad: Harley-Alias, hoher Hubraum',
    payload: { vehicle_type: 'motorcycle', brand: 'harley', model: 'street bob', vin: '1HD1KB4197Y000001', displacement_ccm: 1746, power_kw: 63 },
  },
  {
    label: 'Motorrad: kleine 125er',
    payload: { vehicle_type: 'motorcycle', brand: 'yamaha', model: 'yzf-r 125', vin: 'JYARJ06E000000001', displacement_ccm: 125, power_kw: 11 },
  },
  {
    label: 'Motorrad: „BMW Motorrad“ → BMW',
    payload: { vehicle_type: 'motorcycle', brand: 'bmw motorrad', model: 'r 1250 gs', vin: 'WB10A0309LZ000001', displacement_ccm: 1254, power_kw: 100 },
  },
  {
    label: 'Unplausibel: 125 ccm bei einem PKW',
    payload: { vehicle_type: 'car', brand: 'opel', model: 'corsa', vin: 'W0L0AHL0855000001', displacement_ccm: 125, power_kw: 150 },
  },
  {
    label: 'Unplausibel: 250 kW bei einem Motorrad',
    payload: { vehicle_type: 'motorcycle', brand: 'kawasaki', model: 'ninja h2', vin: 'JKAZXCJ15LA000001', displacement_ccm: 998, power_kw: 250 },
  },
  {
    label: 'Ungültige VIN: verbotener Buchstabe „I“',
    payload: { vehicle_type: 'car', brand: 'bmw', model: '3er', vin: 'WVWZZZ1JZXWI00001', displacement_ccm: 1998, power_kw: 140 },
  },
  {
    label: 'Ungültige VIN: zu kurz',
    payload: { vehicle_type: 'motorcycle', brand: 'ktm', model: 'duke 390', vin: 'TOO-SHORT-VIN', displacement_ccm: 373, power_kw: 32 },
  },
  {
    label: 'Server-Fehler (422): Marke nur Leerzeichen',
    payload: { vehicle_type: 'car', brand: '   ', model: 'golf', vin: 'WVWZZZ1JZXW000001', displacement_ccm: 1984, power_kw: 150 },
  },
  {
    label: 'Server-Fehler (422): Modell nur Leerzeichen',
    payload: { vehicle_type: 'car', brand: 'vw', model: '   ', vin: 'WVWZZZ1JZXW000001', displacement_ccm: 1984, power_kw: 150 },
  },
];