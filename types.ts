export interface User {
  name: string;
  email: string;
  role: 'patient' | 'doctor';
}

export interface SymptomAnalysisResult {
  potentialConditions: Array<{
    name: string;
    description: string;
    severity: string;
  }>;
  recommendedSpecialist: string;
  firstAidSteps: string[];
  disclaimer: string;
}

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  phone: string;
  lat: number;
  lng: number;
  delivery: boolean;
}

export interface MedicineInfo {
    name: string;
    uses: string[];
    sideEffects: string[];
    dosage: string;
    warnings: string[];
    disclaimer: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  availability: {
    date: string; // YYYY-MM-DD
    slots: string[]; // HH:mm
  }[];
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  date: string;
  time: string;
  reason: string;
  status: 'scheduled' | 'completed' | 'cancelled';
}

export type OrderStatus = 'pending' | 'confirmed' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface MedicineOrder {
  id: string;
  patientId: string;
  pharmacyId: string;
  pharmacyName: string;
  prescriptionImageUrl?: string;
  deliveryAddress: string;
  status: OrderStatus;
  orderDate: string; // ISO String
}