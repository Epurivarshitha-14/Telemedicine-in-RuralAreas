import React, { useState } from 'react';
import type { Doctor, User } from '../types';
import { mockDoctors } from '../data/mockDoctors';
import { translations } from '../constants';
import { ChevronLeftIcon, PhoneIcon, WhatsAppIcon, StethoscopeIcon } from './icons';
import { CalendarIcon } from '../components/icons';

interface AppointmentBookingProps {
  onBack: () => void;
  user: User;
}

type Step = 'selectDoctor' | 'selectDateTime' | 'confirm' | 'success';

const t = translations.en.appointmentBooking;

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

const AppointmentBooking: React.FC<AppointmentBookingProps> = ({ onBack, user }) => {
  const [step, setStep] = useState<Step>('selectDoctor');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const [isBooking, setIsBooking] = useState(false);

  const handleSelectDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setStep('selectDateTime');
  };

  const handleConfirmBooking = () => {
    setIsBooking(true);
    // Simulate API call
    setTimeout(() => {
      setIsBooking(false);
      setStep('success');
    }, 1500);
  };
  
  const resetFlow = () => {
      setStep('selectDoctor');
      setSelectedDoctor(null);
      setSelectedDate(null);
      setSelectedTime(null);
      setReason('');
  }

  const renderContent = () => {
    switch (step) {
      case 'selectDoctor':
        return (
          <>
            <div className="p-4 mb-6 rounded-lg bg-blue-900/10 border border-blue-700/20">
                <h3 className="font-bold text-lg text-blue-900">{t.bookByPhoneTitle}</h3>
                <p className="text-sm text-blue-800/80 mt-1">{t.bookByPhoneDesc}</p>
                <div className="flex space-x-3 mt-4">
                    <a href="tel:+910000000000" className="flex-1 text-center py-2 px-3 bg-green-600 text-white rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-green-500 transition-colors animate-button-press">
                        <PhoneIcon className="w-5 h-5"/>
                        <span>{t.callButton}</span>
                    </a>
                    <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2 px-3 bg-teal-500 text-white rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-teal-400 transition-colors animate-button-press">
                        <WhatsAppIcon className="w-5 h-5"/>
                        <span>{t.whatsappButton}</span>
                    </a>
                </div>
            </div>
             <div className="relative text-center my-6">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-[var(--color-border)]"></div>
                </div>
                <div className="relative flex justify-center">
                    <span className="bg-[var(--color-bg-card)] px-2 text-sm text-[var(--color-text-secondary)]">{t.orDivider}</span>
                </div>
            </div>
            <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">{t.step1Title}</h2>
            <div className="space-y-4 animate-stagger-children">
              {mockDoctors.map((doc, index) => (
                <div key={doc.id} className="p-4 flex items-center justify-between bg-[var(--color-bg-hover)] rounded-lg border border-[var(--color-border)]" style={{ animationDelay: `${index * 70}ms` }}>
                  <div>
                    <h3 className="font-bold text-lg text-[var(--color-text)]">{doc.name}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)]">{doc.specialty}</p>
                  </div>
                  <button onClick={() => handleSelectDoctor(doc)} className="py-2 px-4 font-semibold text-sm text-white bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] animate-button-press">{t.viewAvailability}</button>
                </div>
              ))}
            </div>
          </>
        );
      
      case 'selectDateTime':
        if (!selectedDoctor) return null;
        const availableDates = selectedDoctor.availability.map(a => a.date);
        const slotsForSelectedDate = selectedDoctor.availability.find(a => a.date === selectedDate)?.slots || [];
        return (
          <>
            <div className="p-4 mb-4 rounded-lg bg-[var(--color-bg-hover)] border border-[var(--color-border)]">
              <p className="text-sm text-[var(--color-text-secondary)]">Selected Doctor</p>
              <h3 className="font-bold text-lg text-[var(--color-text)]">{selectedDoctor.name} <span className="text-sm font-normal text-[var(--color-text-secondary)]">({selectedDoctor.specialty})</span></h3>
              <button onClick={() => { setSelectedDoctor(null); setStep('selectDoctor'); }} className="text-xs text-[var(--color-primary)] hover:underline mt-1">{t.changeDoctor}</button>
            </div>
            <h2 className="text-xl font-bold text-[var(--color-text)] mb-2">{t.selectDate}</h2>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-6">
              {availableDates.map(date => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`p-3 text-center rounded-lg border text-sm font-semibold transition-colors animate-button-press ${selectedDate === date ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]' : 'bg-transparent border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-bg-hover)]'}`}
                >
                  {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </button>
              ))}
            </div>
            {selectedDate && (
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text)] mb-3">{t.availableSlots} {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</h3>
                {slotsForSelectedDate.length > 0 ? (
                    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
                        {slotsForSelectedDate.map(time => (
                            <button key={time} onClick={() => { setSelectedTime(time); setStep('confirm');}} className="p-3 text-center rounded-lg border text-sm font-semibold bg-[var(--color-bg-hover)] border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-colors animate-button-press">{time}</button>
                        ))}
                    </div>
                ) : (
                    <p className="text-[var(--color-text-secondary)]">{t.noSlots}</p>
                )}
              </div>
            )}
          </>
        );

      case 'confirm':
        if (!selectedDoctor || !selectedDate || !selectedTime) return null;
        return (
            <>
                <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">{t.step3Title}</h2>
                <div className="p-4 bg-[var(--color-bg-hover)] rounded-lg border border-[var(--color-border)] space-y-3">
                    <p className="text-sm text-[var(--color-text-secondary)]">{t.confirmingFor} <strong className="text-[var(--color-text)]">{selectedDoctor.name}</strong></p>
                    <p className="text-sm text-[var(--color-text-secondary)]">{t.on} <strong className="text-[var(--color-text)]">{new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</strong></p>
                    <p className="text-sm text-[var(--color-text-secondary)]">{t.at} <strong className="text-[var(--color-text)]">{selectedTime}</strong></p>
                </div>
                <div className="mt-6">
                    <label htmlFor="reason" className="block text-sm font-medium text-[var(--color-text-secondary)]">{t.reasonLabel}</label>
                    <textarea id="reason" value={reason} onChange={e => setReason(e.target.value)} rows={3} className="w-full mt-1 p-3 text-[var(--color-text)] bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" placeholder={t.reasonPlaceholder}></textarea>
                </div>
                <button onClick={handleConfirmBooking} disabled={isBooking} className="w-full mt-6 py-3 px-4 font-semibold text-white bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] disabled:opacity-50 flex items-center justify-center animate-button-press">
                     {isBooking && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                    {isBooking ? t.booking : t.confirmButton}
                </button>
            </>
        );
      
      case 'success':
        return (
            <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto bg-green-200 rounded-full flex items-center justify-center">
                    <CalendarIcon className="w-8 h-8 text-green-700" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-[var(--color-text)]">{t.successTitle}</h2>
                <p className="mt-2 text-[var(--color-text-secondary)]">{t.successMessage}</p>
                <div className="flex space-x-4 mt-6">
                    <button onClick={onBack} className="flex-1 py-2 px-4 font-semibold text-[var(--color-text)] bg-[var(--color-bg-hover)] rounded-lg hover:bg-[var(--color-border)] transition-colors animate-button-press">{translations.en.backToDashboard}</button>
                    <button onClick={resetFlow} className="flex-1 py-2 px-4 font-semibold text-white bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors animate-button-press">{t.bookAnother}</button>
                </div>
            </div>
        );

      default: return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-slide-in-up">
      <PageHeader title={t.title} onBack={onBack} />
      <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-lg">
        {renderContent()}
      </div>
    </div>
  );
};

export default AppointmentBooking;