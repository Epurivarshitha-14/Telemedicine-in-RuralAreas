import React, { useState, useEffect } from 'react';
import type { User, Appointment } from '../types';
import { mockAppointments } from '../data/mockAppointments';
import { translations } from '../constants';
import {
  StethoscopeIcon,
  MapPinIcon,
  CameraIcon,
  CalendarIcon,
  TruckIcon,
  HistoryIcon,
  LogoutIcon,
  VideoCameraIcon,
  ChevronRightIcon,
  PlusIcon,
  HeartIcon,
  ClipboardListIcon,
  PillIcon,
  BellIcon,
  FileTextIcon,
} from '../components/icons';
import SymptomChecker from '../components/SymptomChecker';
import Pharmacies from '../components/Pharmacies';
import MedicineScanner from '../components/MedicineScanner';
import AppointmentBooking from '../components/AppointmentBooking';
import MedicineDelivery from '../components/MedicineDelivery';
import AppointmentHistory from '../components/AppointmentHistory';
import VideoConsultation from '../components/VideoConsultation';

type Feature = 
  | 'symptomChecker'
  | 'findPharmacies'
  | 'medicineScanner'
  | 'bookAppointment'
  | 'medicineDelivery'
  | 'appointmentHistory'
  | 'videoConsult';

interface DashboardPageProps {
  user: User;
  onLogout: () => void;
}

const t = translations.en;
const td = t.dashboard;
const tf = t.features;

const featureMap = {
  symptomChecker: { icon: StethoscopeIcon, title: tf.symptomChecker.title, desc: tf.symptomChecker.desc },
  findPharmacies: { icon: MapPinIcon, title: tf.findPharmacies.title, desc: tf.findPharmacies.desc },
  medicineScanner: { icon: CameraIcon, title: tf.medicineScanner.title, desc: tf.medicineScanner.desc },
  bookAppointment: { icon: CalendarIcon, title: tf.bookAppointment.title, desc: tf.bookAppointment.desc },
  medicineDelivery: { icon: TruckIcon, title: tf.medicineDelivery.title, desc: tf.medicineDelivery.desc },
  appointmentHistory: { icon: HistoryIcon, title: tf.appointmentHistory.title, desc: tf.appointmentHistory.desc },
  videoConsult: { icon: VideoCameraIcon, title: tf.videoConsult.title, desc: tf.videoConsult.desc },
};

const notifications = [
  { icon: CalendarIcon, text: "Reminder: Appointment with Dr. Singh tomorrow at 3:00 PM", time: "2h ago", type: "reminder" },
  { icon: FileTextIcon, text: "Dr. Sharma has uploaded a new prescription for you.", time: "1d ago", type: "alert" },
  { icon: HeartIcon, text: "Health Tip: Remember to stay hydrated during hot weather.", time: "2d ago", type: "info" },
];

const recentActivities = [
  { icon: StethoscopeIcon, text: "Symptom check completed", time: "1h ago" },
  { icon: CalendarIcon, text: "Appointment booked with Dr. Singh", time: "Yesterday" },
  { icon: TruckIcon, text: "Medicine order #ord002 is out for delivery", time: "Yesterday" },
  { icon: PillIcon, text: "Scanned 'Paracetamol'", time: "3d ago" },
];

const DashboardPage: React.FC<DashboardPageProps> = ({ user, onLogout }) => {
  const [activeFeature, setActiveFeature] = useState<Feature | null>(null);
  const [appointmentForCall, setAppointmentForCall] = useState<Appointment | null>(null);
  const [upcomingAppointments, setUpcomingAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    const futureAppointments = mockAppointments
      .filter(apt => new Date(apt.date) >= now && apt.status === 'scheduled')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      
    setUpcomingAppointments(futureAppointments.slice(0, 2)); // Get the next 2 appointments
  }, []);

  const handleBack = () => {
    setActiveFeature(null);
    setAppointmentForCall(null);
  };

  const handleJoinCall = (appointment: Appointment) => {
    setAppointmentForCall(appointment);
  };
  
  if (appointmentForCall) {
    return <VideoConsultation appointment={appointmentForCall} onBack={handleBack} />
  }

  const renderFeature = () => {
    switch (activeFeature) {
      case 'symptomChecker':
        return <SymptomChecker onBack={handleBack} />;
      case 'findPharmacies':
        return <Pharmacies onBack={handleBack} />;
      case 'medicineScanner':
        return <MedicineScanner onBack={handleBack} />;
      case 'bookAppointment':
        return <AppointmentBooking onBack={handleBack} user={user} />;
      case 'medicineDelivery':
         return <MedicineDelivery onBack={handleBack} user={user} />;
      case 'appointmentHistory':
         return <AppointmentHistory onBack={handleBack} user={user} onJoinCall={handleJoinCall} />;
      case 'videoConsult':
         return <AppointmentHistory onBack={handleBack} user={user} onJoinCall={handleJoinCall} filterForVideo={true} />;
      default:
        return null;
    }
  };
  
  const MainDashboard = () => (
    <main className="animate-slide-in-up">
        <header className="flex justify-between items-center mb-6">
            <div>
                <h1 className="text-3xl font-bold text-[var(--color-text)]">{td.welcome.replace('{name}', user.name.split(' ')[0])}</h1>
                <p className="text-[var(--color-text-secondary)] mt-1">Your personal health dashboard.</p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] bg-[var(--color-bg-card)] rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-bg-hover)] transition-colors animate-button-press"
            >
              <LogoutIcon className="w-4 h-4" />
              <span>{td.logout}</span>
            </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 lg:items-start gap-8">
            {/* Main Content: Features */}
            <div className="lg:col-span-2">
                 <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 animate-stagger-children">
                    {Object.keys(featureMap).map((key, index) => {
                        const feature = featureMap[key as Feature];
                        const Icon = feature.icon;
                        return (
                        <button
                            key={key}
                            onClick={() => setActiveFeature(key as Feature)}
                            className="group p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 text-left relative overflow-hidden animate-button-press border border-[var(--color-border)] hover:border-[var(--color-primary)]"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-bl from-[var(--color-primary-light)] to-transparent rounded-full opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all duration-400"></div>
                            <div className="relative z-10">
                                <Icon className="w-8 h-8 text-[var(--color-primary)] mb-3" />
                                <h3 className="text-lg font-semibold text-[var(--color-text)]">{feature.title}</h3>
                                <p className="text-[var(--color-text-secondary)] text-sm mt-1">{feature.desc}</p>
                            </div>
                        </button>
                        );
                    })}
                </div>
            </div>

            {/* Sidebar: Appointments & Quick Actions */}
            <div className="space-y-8">
                {/* Upcoming Appointments */}
                <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-md">
                    <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">Upcoming Appointments</h2>
                    {upcomingAppointments.length > 0 ? (
                        <div className="space-y-4">
                            {upcomingAppointments.map(apt => (
                                <div key={apt.id} className="p-4 bg-[var(--color-bg-hover)] rounded-lg border border-[var(--color-border)]">
                                    <p className="font-bold text-md text-[var(--color-text)]">{apt.doctorName}</p>
                                    <p className="text-sm text-[var(--color-text-secondary)]">{apt.doctorSpecialty}</p>
                                    <p className="text-sm text-[var(--color-text-secondary)] mt-2">{new Date(apt.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} at {apt.time}</p>
                                </div>
                            ))}
                            <button onClick={() => setActiveFeature('appointmentHistory')} className="w-full text-sm font-semibold text-[var(--color-primary)] hover:underline mt-2 flex items-center justify-center">
                                View all appointments <ChevronRightIcon className="w-4 h-4 ml-1" />
                            </button>
                        </div>
                    ) : (
                        <div className="text-center py-4">
                            <CalendarIcon className="w-12 h-12 mx-auto text-[var(--color-text-secondary)] opacity-50" />
                            <p className="text-[var(--color-text-secondary)] mt-2">No upcoming appointments.</p>
                             <button onClick={() => setActiveFeature('bookAppointment')} className="mt-4 py-2 px-4 text-sm font-semibold text-white bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors animate-button-press">
                                Book Now
                            </button>
                        </div>
                    )}
                </div>

                {/* Notifications */}
                <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-md">
                    <h2 className="text-xl font-bold text-[var(--color-text)] mb-4 flex items-center">
                        <BellIcon className="w-6 h-6 mr-2 text-[var(--color-primary)]" />
                        Notifications
                    </h2>
                    <div className="space-y-4">
                        {notifications.map((notification, index) => {
                            const Icon = notification.icon;
                            let iconBgClass = 'bg-gray-200 text-gray-600';
                            if (notification.type === 'reminder') iconBgClass = 'bg-blue-100 text-blue-600';
                            if (notification.type === 'alert') iconBgClass = 'bg-green-100 text-green-600';
                            
                            return (
                                <div key={index} className="flex items-start">
                                    <div className={`p-2 rounded-full mr-3 mt-1 ${iconBgClass}`}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-[var(--color-text)] leading-tight">{notification.text}</p>
                                        <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{notification.time}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                 {/* Health Metrics */}
                <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-md">
                    <h2 className="text-xl font-bold text-[var(--color-text)] mb-4 flex items-center">
                        <HeartIcon className="w-6 h-6 mr-2 text-[var(--color-primary)]"/>
                        Health Metrics
                    </h2>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-[var(--color-bg-hover)] rounded-lg">
                            <span className="text-sm font-medium text-[var(--color-text-secondary)]">Last Checkup</span>
                            <span className="font-bold text-[var(--color-text)]">Feb 12, 2024</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-[var(--color-bg-hover)] rounded-lg">
                            <span className="text-sm font-medium text-[var(--color-text-secondary)]">Heart Rate</span>
                            <span className="font-bold text-[var(--color-text)]">72 bpm</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-[var(--color-bg-hover)] rounded-lg">
                            <span className="text-sm font-medium text-[var(--color-text-secondary)]">Blood Pressure</span>
                            <span className="font-bold text-[var(--color-text)]">120/80</span>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                 <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-md">
                    <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">Quick Actions</h2>
                    <div className="space-y-3">
                        <button onClick={() => setActiveFeature('bookAppointment')} className="w-full flex items-center text-left p-4 bg-[var(--color-bg-hover)] rounded-lg border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors group animate-button-press">
                            <div className="p-2 bg-[var(--color-primary-light)] rounded-lg mr-4">
                               <PlusIcon className="w-6 h-6 text-[var(--color-primary)]" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-[var(--color-text)]">Book New Appointment</h3>
                                <p className="text-sm text-[var(--color-text-secondary)]">Schedule your next visit.</p>
                            </div>
                            <ChevronRightIcon className="w-5 h-5 ml-auto text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors" />
                        </button>
                        <button onClick={() => setActiveFeature('symptomChecker')} className="w-full flex items-center text-left p-4 bg-[var(--color-bg-hover)] rounded-lg border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors group animate-button-press">
                           <div className="p-2 bg-[var(--color-primary-light)] rounded-lg mr-4">
                               <StethoscopeIcon className="w-6 h-6 text-[var(--color-primary)]" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-[var(--color-text)]">Check Symptoms</h3>
                                <p className="text-sm text-[var(--color-text-secondary)]">Use the AI assistant.</p>
                            </div>
                            <ChevronRightIcon className="w-5 h-5 ml-auto text-[var(--color-text-secondary)] group-hover:text-[var(--color-primary)] transition-colors" />
                        </button>
                    </div>
                </div>
                
                 {/* Recent Activity */}
                <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-md">
                    <h2 className="text-xl font-bold text-[var(--color-text)] mb-4 flex items-center">
                        <ClipboardListIcon className="w-6 h-6 mr-2 text-[var(--color-primary)]" />
                        Recent Activity
                    </h2>
                    <div className="space-y-4">
                        {recentActivities.map((activity, index) => {
                            const Icon = activity.icon;
                            return (
                                <div key={index} className="flex items-start">
                                    <div className="p-2 bg-[var(--color-bg-hover)] rounded-full mr-3 mt-1">
                                        <Icon className="w-5 h-5 text-[var(--color-text-secondary)]" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-[var(--color-text)] leading-tight">{activity.text}</p>
                                        <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{activity.time}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    </main>
  );

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      {activeFeature ? renderFeature() : <MainDashboard />}
    </div>
  );
};

export default DashboardPage;