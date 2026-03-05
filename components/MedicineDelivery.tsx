import React, { useState, useRef } from 'react';
import type { User, OrderStatus } from '../types';
import { mockMedicineOrders } from '../data/mockMedicineOrders';
import { mockPharmacies } from '../data/mockPharmacies';
import { translations } from '../constants';
import { ChevronLeftIcon, TruckIcon, CameraIcon } from './icons';

interface MedicineDeliveryProps {
  onBack: () => void;
  user: User;
}

type Tab = 'myOrders' | 'newRequest';

const t = translations.en.medicineDelivery;

const getStatusChip = (status: OrderStatus) => {
  switch (status) {
    case 'pending': return 'bg-yellow-200 text-yellow-800';
    case 'confirmed': return 'bg-blue-200 text-blue-800';
    case 'out_for_delivery': return 'bg-indigo-200 text-indigo-800';
    case 'delivered': return 'bg-green-200 text-green-800';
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

const MedicineDelivery: React.FC<MedicineDeliveryProps> = ({ onBack, user }) => {
  const [activeTab, setActiveTab] = useState<Tab>('myOrders');
  const [prescriptionImage, setPrescriptionImage] = useState<File | null>(null);
  const [deliveryAddress, setDeliveryAddress] = useState('1-10, SV Nagar, Vijayawada'); // Mock address
  const [selectedPharmacy, setSelectedPharmacy] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<{ prescription?: string; address?: string; pharmacy?: string }>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const deliveryPharmacies = mockPharmacies.filter(p => p.delivery);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setPrescriptionImage(file);
      setErrors(prev => ({...prev, prescription: undefined}));
    }
  };
  
  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (!prescriptionImage) newErrors.prescription = t.noPrescriptionError;
    if (!deliveryAddress.trim()) newErrors.address = t.noAddressError;
    if (!selectedPharmacy) newErrors.pharmacy = t.noPharmacyError;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
    }, 1500);
  };
  
  if (showSuccess) {
      return (
        <div className="max-w-4xl mx-auto animate-slide-in-up">
            <PageHeader title={t.title} onBack={onBack}/>
             <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-lg text-center py-10">
                <div className="w-16 h-16 mx-auto bg-green-200 rounded-full flex items-center justify-center">
                    <TruckIcon className="w-8 h-8 text-green-700" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-[var(--color-text)]">{t.successTitle}</h2>
                <p className="mt-2 text-[var(--color-text-secondary)]">{t.successMessage}</p>
                <div className="flex space-x-4 mt-6 justify-center">
                    <button onClick={onBack} className="py-2 px-4 font-semibold text-[var(--color-text)] bg-[var(--color-bg-hover)] rounded-lg hover:bg-[var(--color-border)] transition-colors animate-button-press">{translations.en.backToDashboard}</button>
                    <button onClick={() => {setShowSuccess(false); setActiveTab('myOrders');}} className="py-2 px-4 font-semibold text-white bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors animate-button-press">{t.viewOrders}</button>
                </div>
            </div>
        </div>
      );
  }

  return (
    <div className="max-w-4xl mx-auto animate-slide-in-up">
      <PageHeader title={t.title} onBack={onBack} />
      <div className="mb-4 border-b border-[var(--color-border)]">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('myOrders')}
            className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'myOrders' ? 'border-[var(--color-primary)] text-[var(--color-primary)]' : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:border-gray-300'}`}
          >
            {t.myOrders}
          </button>
          <button
            onClick={() => setActiveTab('newRequest')}
            className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'newRequest' ? 'border-[var(--color-primary)] text-[var(--color-primary)]' : 'border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:border-gray-300'}`}
          >
            {t.newRequest}
          </button>
        </nav>
      </div>

      <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-lg">
        {activeTab === 'myOrders' && (
          <div className="animate-fade-in">
            {mockMedicineOrders.length > 0 ? (
              <ul className="space-y-4 animate-stagger-children">
                {mockMedicineOrders.map((order, index) => (
                  <li key={order.id} className="p-4 bg-[var(--color-bg-hover)] rounded-lg border border-[var(--color-border)]" style={{ animationDelay: `${index * 70}ms` }}>
                    <div className="flex justify-between items-start">
                        <div>
                           <p className="text-xs text-[var(--color-text-secondary)]">{t.orderId}: {order.id}</p>
                           <h3 className="font-bold text-[var(--color-text)]">{order.pharmacyName}</h3>
                           <p className="text-sm text-[var(--color-text-secondary)]">{new Date(order.orderDate).toLocaleDateString()}</p>
                        </div>
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusChip(order.status)}`}>{t[order.status]}</span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="text-center text-[var(--color-text-secondary)] py-8">{t.noOrders}</p>}
          </div>
        )}
        {activeTab === 'newRequest' && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-bold text-[var(--color-text)] mb-4">{t.formTitle}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1 */}
                <div>
                    <label className="block text-sm font-medium text-[var(--color-text-secondary)]">{t.step1}</label>
                     <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                     <div onClick={() => fileInputRef.current?.click()} className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-[var(--color-border)] border-dashed rounded-md cursor-pointer hover:border-[var(--color-primary)]">
                        <div className="space-y-1 text-center">
                            {prescriptionImage ? (
                                <p className="text-sm text-green-600">{prescriptionImage.name} selected</p>
                            ) : (
                                <>
                                    <CameraIcon className="mx-auto h-12 w-12 text-gray-400" />
                                    <p className="text-sm text-[var(--color-text-secondary)]">{t.uploadPrompt}</p>
                                </>
                            )}
                        </div>
                     </div>
                     {errors.prescription && <p className="text-xs text-red-500 mt-1">{errors.prescription}</p>}
                </div>
                {/* Step 2 */}
                <div>
                    <label htmlFor="address" className="block text-sm font-medium text-[var(--color-text-secondary)]">{t.addressLabel}</label>
                    <textarea id="address" value={deliveryAddress} onChange={e => setDeliveryAddress(e.target.value)} rows={2} className="w-full mt-1 p-3 text-[var(--color-text)] bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"></textarea>
                    {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                </div>
                {/* Step 3 */}
                <div>
                    <label htmlFor="pharmacy" className="block text-sm font-medium text-[var(--color-text-secondary)]">{t.pharmacyLabel}</label>
                    <select id="pharmacy" value={selectedPharmacy} onChange={e => setSelectedPharmacy(e.target.value)} className="w-full mt-1 p-3 text-[var(--color-text)] bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]">
                        <option value="">{t.selectPharmacy}</option>
                        {deliveryPharmacies.map(p => <option key={p.id} value={p.id}>{p.name} - {p.address}</option>)}
                    </select>
                    {errors.pharmacy && <p className="text-xs text-red-500 mt-1">{errors.pharmacy}</p>}
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full py-3 px-4 font-semibold text-white bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] disabled:opacity-50 flex items-center justify-center animate-button-press">
                    {isSubmitting && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                    {isSubmitting ? t.submitting : t.submitRequest}
                </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicineDelivery;