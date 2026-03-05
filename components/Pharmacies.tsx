import React, { useState } from 'react';
import type { Pharmacy } from '../types';
import { mockPharmacies } from '../data/mockPharmacies';
import { translations } from '../constants';
import { ChevronLeftIcon, MapPinIcon, PhoneIcon } from './icons';

interface PharmaciesProps {
  onBack: () => void;
}

const t = translations.en.pharmacies;

// Haversine distance formula
const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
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

const Pharmacies: React.FC<PharmaciesProps> = ({ onBack }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [foundPharmacies, setFoundPharmacies] = useState<Pharmacy[]>([]);

  const handleFindPharmacies = () => {
    setLoading(true);
    setError(null);
    setFoundPharmacies([]);

    if (!navigator.geolocation) {
      setError(t.geolocationNotSupported);
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const sortedPharmacies = [...mockPharmacies]
          .map(pharmacy => ({
            ...pharmacy,
            distance: getDistance(latitude, longitude, pharmacy.lat, pharmacy.lng),
          }))
          .sort((a, b) => a.distance - b.distance);
        
        setFoundPharmacies(sortedPharmacies);
        setLoading(false);
      },
      (geoError) => {
        switch (geoError.code) {
          case geoError.PERMISSION_DENIED:
            setError(t.permissionDenied);
            break;
          case geoError.POSITION_UNAVAILABLE:
            setError(t.positionUnavailable);
            break;
          case geoError.TIMEOUT:
            setError(t.timeout);
            break;
          default:
            setError(t.unknownError);
            break;
        }
        setLoading(false);
      }
    );
  };
  
  const SkeletonLoader = () => (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="p-4 bg-[var(--color-bg-hover)] rounded-lg animate-skeleton h-24"></div>
      ))}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto animate-slide-in-up">
      <PageHeader title={t.title} onBack={onBack} />
      <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-lg">
        {loading && <SkeletonLoader />}

        {error && (
          <div className="text-center py-8">
            <h3 className="text-lg font-semibold text-red-600">{t.errorTitle}</h3>
            <p className="text-[var(--color-text-secondary)] mt-2">{error}</p>
            <button
                onClick={handleFindPharmacies}
                className="mt-4 py-2 px-4 font-semibold text-white bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors animate-button-press"
            >
                {t.retryButton}
            </button>
          </div>
        )}

        {!loading && !error && foundPharmacies.length === 0 && (
          <div className="text-center py-8">
            <MapPinIcon className="w-16 h-16 mx-auto text-[var(--color-primary)] opacity-50" />
            <h2 className="mt-4 text-xl font-bold text-[var(--color-text)]">{t.findNearbyTitle}</h2>
            <p className="mt-2 text-[var(--color-text-secondary)]">{t.findNearbyDesc}</p>
            <button
                onClick={handleFindPharmacies}
                className="mt-6 py-3 px-6 font-semibold text-white bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 animate-button-press"
            >
                {t.findButton}
            </button>
          </div>
        )}

        {!loading && foundPharmacies.length > 0 && (
          <ul className="space-y-4 animate-stagger-children">
            {foundPharmacies.map((pharmacy, index) => (
              <li
                key={pharmacy.id}
                className="p-4 bg-[var(--color-bg-hover)] rounded-lg border border-[var(--color-border)] transition-shadow hover:shadow-md"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-[var(--color-text)]">{pharmacy.name}</h3>
                        <p className="text-sm text-[var(--color-text-secondary)] mt-1 flex items-start">
                            <MapPinIcon className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                            <span>{pharmacy.address}</span>
                        </p>
                    </div>
                    {pharmacy.delivery && <span className="text-xs font-semibold px-2 py-1 bg-green-200 text-green-800 rounded-full">Delivery Available</span>}
                </div>
                <div className="mt-3 border-t border-[var(--color-border)] pt-3">
                  <a href={`tel:${pharmacy.phone}`} className="flex items-center text-sm text-[var(--color-primary)] hover:underline">
                    <PhoneIcon className="w-4 h-4 mr-2" />
                    <span>{pharmacy.phone}</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Pharmacies;