import React, { useState } from 'react';
import type { User } from '../types';
import { translations } from '../constants';
import { HospitalIcon, GlobeIcon, DevicePhoneMobileIcon, SignalIcon } from '../components/icons';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
  onNavigateToSignUp: () => void;
}

const t = translations.en.login;

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigateToSignUp }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError(t.error);
      return;
    }
    setError('');
    // Mock login logic
    const mockUser: User = {
      name: 'Ravi Kumar',
      email: email,
      role: 'patient',
    };
    onLoginSuccess(mockUser);
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 animate-slide-in-up">
      <div className="w-full max-w-4xl lg:grid lg:grid-cols-2 rounded-2xl shadow-lg overflow-hidden bg-[var(--color-bg-card)]">
        <div className="hidden lg:flex flex-col items-center justify-center p-12 bg-[var(--color-primary-light)]">
          <HospitalIcon className="w-20 h-20 text-[var(--color-primary)]" />
          <h1 className="text-4xl font-bold mt-4 text-[var(--color-text)]">Arogya Mitra</h1>
          <p className="mt-2 text-center text-[var(--color-text-secondary)] opacity-80">Your trusted partner in rural healthcare management.</p>
          <ul className="mt-8 space-y-4 text-left">
              <li className="flex items-center">
                  <GlobeIcon className="w-6 h-6 mr-3 text-[var(--color-primary)]" />
                  <span className="text-[var(--color-text-secondary)]">Multilingual Support</span>
              </li>
              <li className="flex items-center">
                  <DevicePhoneMobileIcon className="w-6 h-6 mr-3 text-[var(--color-primary)]" />
                  <span className="text-[var(--color-text-secondary)]">Works on any device</span>
              </li>
               <li className="flex items-center">
                  <SignalIcon className="w-6 h-6 mr-3 text-[var(--color-primary)]" />
                  <span className="text-[var(--color-text-secondary)]">Low-Bandwidth Friendly</span>
              </li>
          </ul>
        </div>
        <div className="p-8 sm:p-12">
          <div className="text-left">
            <h1 className="text-3xl font-bold text-[var(--color-text)]">{t.title}</h1>
            <p className="text-[var(--color-text-secondary)] mt-2">{t.subtitle}</p>
          </div>
          <form onSubmit={handleLogin} className="mt-8 space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--color-text-secondary)]">{t.emailLabel}</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 mt-1 text-[var(--color-text)] bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow,border-color"
                placeholder={t.emailPlaceholder}
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[var(--color-text-secondary)]">{t.passwordLabel}</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 mt-1 text-[var(--color-text)] bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow,border-color"
                placeholder={t.passwordPlaceholder}
              />
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 px-4 font-semibold text-white bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 animate-button-press"
            >
              {t.button}
            </button>
          </form>
          <p className="mt-8 text-sm text-center text-[var(--color-text-secondary)]">
            {t.noAccount}{' '}
            <button onClick={onNavigateToSignUp} className="font-medium text-[var(--color-primary)] hover:underline">
              {t.signUpLink}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;