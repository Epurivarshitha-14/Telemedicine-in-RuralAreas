import type { Doctor } from '../types';

// Helper to get future dates
const getFutureDate = (daysToAdd: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);
  return date.toISOString().split('T')[0]; // YYYY-MM-DD
};

export const mockDoctors: Doctor[] = [
  {
    id: 'doc001',
    name: 'Dr. Anjali Sharma',
    specialty: 'General Physician',
    availability: [
      {
        date: getFutureDate(1),
        slots: ['09:00', '09:30', '10:00', '11:30', '12:00'],
      },
      {
        date: getFutureDate(2),
        slots: ['14:00', '14:30', '15:00'],
      },
      {
        date: getFutureDate(4),
        slots: ['10:00', '10:30', '11:00', '11:30'],
      },
    ],
  },
  {
    id: 'doc002',
    name: 'Dr. Vikram Singh',
    specialty: 'Pediatrician',
    availability: [
      {
        date: getFutureDate(1),
        slots: ['10:00', '10:20', '10:40', '11:00'],
      },
      {
        date: getFutureDate(3),
        slots: ['15:00', '15:20', '15:40', '16:00', '16:20'],
      },
      {
        date: getFutureDate(5),
        slots: ['09:00', '09:20'],
      },
    ],
  },
  {
    id: 'doc003',
    name: 'Dr. Priya Desai',
    specialty: 'Dermatologist',
    availability: [
      {
        date: getFutureDate(2),
        slots: ['11:00', '11:15', '11:30', '11:45'],
      },
      {
        date: getFutureDate(3),
        slots: ['12:00', '12:15', '12:30'],
      },
    ],
  },
    {
    id: 'doc004',
    name: 'Dr. Rahul Mehta',
    specialty: 'Cardiologist',
    availability: [
      {
        date: getFutureDate(5),
        slots: ['13:00', '13:30', '14:00'],
      },
    ],
  },
];
