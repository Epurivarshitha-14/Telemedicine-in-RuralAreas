import type { MedicineOrder } from '../types';

const getPastDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

export const mockMedicineOrders: MedicineOrder[] = [
  {
    id: 'ord001',
    patientId: 'user001',
    pharmacyId: 'ph001',
    pharmacyName: 'Apollo Pharmacy',
    deliveryAddress: '1-10, SV Nagar, Vijayawada',
    status: 'delivered',
    orderDate: getPastDate(2),
  },
  {
    id: 'ord002',
    patientId: 'user001',
    pharmacyId: 'ph004',
    pharmacyName: 'Arogya Medical Store',
    deliveryAddress: '4-25, Seethammadhara, Visakhapatnam',
    status: 'out_for_delivery',
    orderDate: getPastDate(0),
  },
  {
    id: 'ord003',
    patientId: 'user001',
    pharmacyId: 'ph002',
    pharmacyName: 'MedPlus Pharmacy',
    deliveryAddress: '1-10, SV Nagar, Vijayawada',
    status: 'confirmed',
    orderDate: getPastDate(1),
  },
  {
    id: 'ord004',
    patientId: 'user001',
    pharmacyId: 'ph001',
    pharmacyName: 'Apollo Pharmacy',
    deliveryAddress: '1-10, SV Nagar, Vijayawada',
    status: 'cancelled',
    orderDate: getPastDate(5),
  },
    {
    id: 'ord005',
    patientId: 'user001',
    pharmacyId: 'ph002',
    pharmacyName: 'MedPlus Pharmacy',
    deliveryAddress: '1-10, SV Nagar, Vijayawada',
    status: 'pending',
    orderDate: new Date().toISOString(),
  },
];