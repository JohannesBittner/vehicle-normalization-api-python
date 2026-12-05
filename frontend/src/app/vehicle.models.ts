// Typen spiegeln die Pydantic-Schemas in app/schemas.py. Sie sind hier von Hand gepflegt.
// Alternativ ließen sie sich aus der OpenAPI-Beschreibung (/openapi.json) generieren.

export type VehicleType = 'car' | 'motorcycle';

export interface VehicleRequest {
  vehicle_type: VehicleType;
  brand: string;
  model: string;
  vin: string;
  displacement_ccm: number;
  power_kw: number;
}

export interface VehicleResponse {
  vehicle_type: VehicleType;
  brand: string;
  model: string;
  vin: string;
  vin_valid: boolean;
  displacement_ccm: number;
  displacement_plausible: boolean;
  power_kw: number;
  power_plausible: boolean;
}

export interface ValidationDetail {
  loc: (string | number)[];
  msg: string;
  type: string;
}
