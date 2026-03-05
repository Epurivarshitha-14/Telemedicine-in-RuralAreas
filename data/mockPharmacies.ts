import type { Pharmacy } from '../types';

export const mockPharmacies: Pharmacy[] = [
  {
    id: 'ph001',
    name: 'Apollo Pharmacy',
    address: '123 Main Road, Vijayawada, Andhra Pradesh',
    phone: '+91 866-2471234',
    lat: 16.5062,
    lng: 80.6480,
    delivery: true,
  },
  {
    id: 'ph002',
    name: 'MedPlus Pharmacy',
    address: '456 Benz Circle, Vijayawada, Andhra Pradesh',
    phone: '+91 866-2485678',
    lat: 16.4950,
    lng: 80.6655,
    delivery: true,
  },
  {
    id: 'ph003',
    name: 'Sri Balaji Medicals',
    address: '789 Temple Street, Tirupati, Andhra Pradesh',
    phone: '+91 877-2244556',
    lat: 13.6288,
    lng: 79.4192,
    delivery: false,
  },
  {
    id: 'ph004',
    name: 'Arogya Medical Store',
    address: '101 RTC Complex Road, Visakhapatnam, Andhra Pradesh',
    phone: '+91 891-2754321',
    lat: 17.7252,
    lng: 83.3033,
    delivery: true,
  },
  {
    id: 'ph005',
    name: 'Jan Aushadhi Kendra',
    address: '22 Collector Office Road, Guntur, Andhra Pradesh',
    phone: '+91 863-2223344',
    lat: 16.3067,
    lng: 80.4365,
    delivery: false,
  },
];