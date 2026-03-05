import type { Appointment } from '../types';

const getPastDate = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

const getFutureDate = (daysInFuture: number): string => {
    const date = new Date();
    date.setDate(date.getDate() + daysInFuture);
    return date.toISOString().split('T')[0];
}

export const mockAppointments: Appointment[] = [
  {
    id: 'apt001',
    patientId: 'user001',
    doctorId: 'doc001',
    doctorName: 'Dr. Anjali Sharma',
    doctorSpecialty: 'General Physician',
    date: getPastDate(5),
    time: '10:00',
    reason: 'Follow-up checkup',
    status: 'completed',
  },
  {
    id: 'apt002',
    patientId: 'user001',
    doctorId: 'doc003',
    doctorName: 'Dr. Priya Desai',
    doctorSpecialty: 'Dermatologist',
    date: getPastDate(20),
    time: '11:30',
    reason: 'Skin rash',
    status: 'completed',
  },
  {
    id: 'apt003',
    patientId: 'user001',
    doctorId: 'doc002',
    doctorName: 'Dr. Vikram Singh',
    doctorSpecialty: 'Pediatrician',
    date: getFutureDate(3),
    time: '15:00',
    reason: 'Child vaccination',
    status: 'scheduled',
  },
    {
    id: 'apt004',
    patientId: 'user001',
    doctorId: 'doc001',
    doctorName: 'Dr. Anjali Sharma',
    doctorSpecialty: 'General Physician',
    date: getPastDate(2),
    time: '09:30',
    reason: 'Flu symptoms',
    status: 'cancelled',
  },
];
