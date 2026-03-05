import React, { useState, useEffect } from 'react';
import type { User, Appointment } from '../types';
import { mockAppointments } from '../data/mockAppointments';
import { translations } from '../constants';
import { ChevronLeftIcon, CalendarIcon } from './icons';

interface AppointmentHistoryProps {
  onBack: () => void;
  user: User;
  onJoinCall: (appointment: Appointment) => void;
  filterForVideo?: boolean;
}

const t = translations.en.appointmentHistory;
const ts = translations.en.appointmentStatus;
const tv = translations.en.videoConsult;

const getStatusChip = (status: Appointment['status']) => {
  switch (status) {
    case 'scheduled': return 'bg-blue-200 text-blue-800';
    case 'completed': return 'bg-green-200 text-green-800';
    case 'cancelled': return 'bg-red-200 text-red-800';
  }
};

const PageHeader: React.FC<{ title: string; onBack: () => void }> = ({ title, onBack }) => (
  <header className="flex items-center mb-6">
    <button
      onClick={onBack}
      className="p-2 rounded-full hover:bg-[var(--color-bg-hover)] transition-colors mr-4 animate-button-press"
    >
      <ChevronLeftIcon className="w-6 h-6 text-[var(--color-text-secondary)]" />
    </button>
    <h1 className="text-2xl font-bold text-[var(--color-text)]">{title}</h1>
  </header>
);

const AppointmentCard: React.FC<{ appointment: Appointment; onJoinCall: (appointment: Appointment) => void, style: React.CSSProperties }> = ({ appointment, onJoinCall, style }) => {
    const isToday = new Date().toISOString().split('T')[0] === appointment.date;
    const canJoinCall = isToday && appointment.status === 'scheduled';

    return (
        <li className="p-4 bg-[var(--color-bg-hover)] rounded-lg border border-[var(--color-border)]" style={style}>
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm font-semibold text-[var(--color-primary)]">{appointment.doctorSpecialty}</p>
                    <h3 className="font-bold text-lg text-[var(--color-text)]">{appointment.doctorName}</h3>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusChip(appointment.status)}`}>{ts[appointment.status]}</span>
            </div>
            <div className="mt-3 text-sm text-[var(--color-text-secondary)]">
                <p><strong className="text-[var(--color-text-secondary)]">Date:</strong> {new Date(appointment.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p><strong className="text-[var(--color-text-secondary)]">Time:</strong> {appointment.time}</p>
                <p><strong className="text-[var(--color-text-secondary)]">{t.reason}:</strong> {appointment.reason}</p>
            </div>
            {canJoinCall && (
                <div className="mt-3 border-t border-[var(--color-border)] pt-3">
                    <button 
                        onClick={() => onJoinCall(appointment)}
                        className="w-full py-2 px-4 font-semibold text-sm text-white bg-green-600 rounded-lg hover:bg-green-500 transition-colors animate-button-press"
                    >
                        {tv.joinCall}
                    </button>
                </div>
            )}
        </li>
    )
};

const AppointmentHistory: React.FC<AppointmentHistoryProps> = ({ onBack, user, onJoinCall, filterForVideo = false }) => {
  const [upcoming, setUpcoming] = useState<Appointment[]>([]);
  const [past, setPast] = useState<Appointment[]>([]);

  useEffect(() => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    now.setHours(0, 0, 0, 0);

    const allAppointments = mockAppointments.filter(apt => apt.patientId === 'user001'); // Mock filter
    
    let filteredAppointments = allAppointments;
    if (filterForVideo) {
        filteredAppointments = allAppointments.filter(apt => apt.status === 'scheduled' && apt.date === today);
    }
    
    const upcomingApts = filteredAppointments
        .filter(apt => new Date(apt.date) >= now && apt.status === 'scheduled')
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    const pastApts = filteredAppointments
        .filter(apt => new Date(apt.date) < now || apt.status !== 'scheduled')
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    setUpcoming(upcomingApts);
    setPast(pastApts);
  }, [user, filterForVideo]);

  const hasAppointments = upcoming.length > 0 || past.length > 0;

  return (
    <div className="max-w-4xl mx-auto animate-slide-in-up">
      <PageHeader title={filterForVideo ? tv.title : t.title} onBack={onBack} />
      <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-lg">
        {!hasAppointments ? (
          <div className="text-center py-8 text-[var(--color-text-secondary)]">
            <CalendarIcon className="w-16 h-16 mx-auto opacity-50"/>
            <p className="mt-4">{t.noAppointments}</p>
          </div>
        ) : (
          <div className="space-y-6">
            {upcoming.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">{t.upcoming}</h2>
                <ul className="space-y-4 animate-stagger-children">
                  {upcoming.map((apt, index) => <AppointmentCard key={apt.id} appointment={apt} onJoinCall={onJoinCall} style={{ animationDelay: `${index * 70}ms` }} />)}
                </ul>
              </div>
            )}
            {past.length > 0 && !filterForVideo && (
              <div>
                <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">{t.past}</h2>
                <ul className="space-y-4 animate-stagger-children">
                  {past.map((apt, index) => <AppointmentCard key={apt.id} appointment={apt} onJoinCall={onJoinCall} style={{ animationDelay: `${index * 70}ms` }} />)}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentHistory;