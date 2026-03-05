import React, { useState } from 'react';
import type { SymptomAnalysisResult } from '../types';
import { getSymptomAnalysis } from '../services/geminiService';
import { translations } from '../constants';
import { ChevronLeftIcon, SparklesIcon } from './icons';

interface SymptomCheckerProps {
  onBack: () => void;
}

const t = translations.en.symptomChecker;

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

const SymptomChecker: React.FC<SymptomCheckerProps> = ({ onBack }) => {
  const [symptoms, setSymptoms] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SymptomAnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!symptoms.trim()) {
      setError(t.noSymptoms);
      return;
    }
    setError(null);
    setIsLoading(true);
    setResult(null);
    try {
      const analysisResult = await getSymptomAnalysis(symptoms);
      setResult(analysisResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.error);
    } finally {
      setIsLoading(false);
    }
  };

  const ResultSkeleton = () => (
    <div className="space-y-6 mt-6">
        <div className="space-y-3">
            <div className="h-6 w-1/2 rounded-md animate-skeleton"></div>
            <div className="h-24 w-full rounded-md animate-skeleton"></div>
        </div>
        <div className="space-y-3">
            <div className="h-6 w-1/3 rounded-md animate-skeleton"></div>
            <div className="h-10 w-full rounded-md animate-skeleton"></div>
        </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto animate-slide-in-up">
      <PageHeader title={t.title} onBack={onBack} />
      <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-lg">
        <div className="relative">
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder={t.placeholder}
            className="w-full h-32 p-4 text-base text-[var(--color-text)] bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-shadow,border-color resize-none"
            disabled={isLoading}
          />
        </div>
        {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
        <button
          onClick={handleAnalyze}
          disabled={isLoading}
          className="w-full mt-4 py-3 px-4 font-semibold text-white bg-[var(--color-primary)] rounded-lg hover:bg-[var(--color-primary-hover)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center animate-button-press"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              {t.analyzing}
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5 mr-2" />
              {t.button}
            </>
          )}
        </button>

        {isLoading && <ResultSkeleton />}
        
        {result && (
          <div className="mt-6 border-t border-[var(--color-border)] pt-6 space-y-6 animate-slide-in-up">
            <h2 className="text-xl font-bold text-[var(--color-text)]">{t.results}</h2>
            
            {/* Potential Conditions */}
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-secondary)] mb-2">{t.potentialConditions}</h3>
              <div className="space-y-3">
                {result.potentialConditions.map((condition, index) => (
                  <div key={index} className="p-4 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-[var(--color-text)]">{condition.name}</h4>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${condition.severity === 'High' ? 'bg-red-200 text-red-800' : condition.severity === 'Medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'}`}>{t.severity}: {condition.severity}</span>
                    </div>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-1">{condition.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Specialist */}
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-secondary)] mb-2">{t.specialist}</h3>
              <p className="p-4 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg text-[var(--color-text)]">{result.recommendedSpecialist}</p>
            </div>

            {/* First Aid */}
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-secondary)] mb-2">{t.firstAid}</h3>
              <ul className="list-disc list-inside p-4 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-secondary)] space-y-2">
                {result.firstAidSteps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </div>

            {/* Disclaimer */}
            <div className="p-4 bg-yellow-100 border-l-4 border-yellow-500 rounded-r-lg">
              <h4 className="font-bold text-yellow-800">{t.disclaimerTitle}</h4>
              <p className="text-sm text-yellow-700 mt-1">{result.disclaimer}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SymptomChecker;