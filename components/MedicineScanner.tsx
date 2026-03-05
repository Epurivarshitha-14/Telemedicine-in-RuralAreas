import React, { useState, useRef } from 'react';
import { getMedicineInfoFromImage } from '../services/geminiService';
import type { MedicineInfo } from '../types';
import { translations } from '../constants';
import { ChevronLeftIcon, SparklesIcon, CameraIcon } from './icons';

interface MedicineScannerProps {
  onBack: () => void;
}

const t = translations.en.medicineScanner;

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

// Helper to convert file to base64
const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });

const MedicineScanner: React.FC<MedicineScannerProps> = ({ onBack }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MedicineInfo | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setResult(null);
      setError(null);
      setImageFile(file);
      setImagePreviewUrl(URL.createObjectURL(file));
      const base64 = await toBase64(file);
      setImageBase64(base64);
    }
  };

  const handleAnalyze = async () => {
    if (!imageFile || !imageBase64) {
      setError(t.noImageError);
      return;
    }
    setError(null);
    setIsLoading(true);
    setResult(null);
    try {
      const analysisResult = await getMedicineInfoFromImage(imageBase64, imageFile.type);
      setResult(analysisResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.error);
    } finally {
      setIsLoading(false);
    }
  };

  const ResultSkeleton = () => (
     <div className="space-y-4 mt-6">
        <div className="h-8 w-3/4 rounded-md animate-skeleton"></div>
        <div className="h-20 w-full rounded-md animate-skeleton"></div>
        <div className="h-20 w-full rounded-md animate-skeleton"></div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto animate-slide-in-up">
      <PageHeader title={t.title} onBack={onBack} />
      <div className="p-6 bg-[var(--color-bg-card)] rounded-2xl shadow-lg">
        <input
          type="file"
          accept="image/*"
          capture="environment"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
        <div
          className="w-full h-48 border-2 border-dashed border-[var(--color-border)] rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-hover)] transition-all"
          onClick={() => fileInputRef.current?.click()}
        >
          {imagePreviewUrl ? (
            <img src={imagePreviewUrl} alt="Medicine preview" className="w-full h-full object-contain rounded-lg" />
          ) : (
            <>
              <CameraIcon className="w-12 h-12 text-[var(--color-text-secondary)]" />
              <p className="mt-2 text-sm font-semibold text-[var(--color-text-secondary)]">{t.uploadPrompt}</p>
            </>
          )}
        </div>

        {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
        
        {imageFile && (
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
                {t.scanButton}
              </>
            )}
          </button>
        )}

        {isLoading && <ResultSkeleton />}
        
        {result && (
           <div className="mt-6 border-t border-[var(--color-border)] pt-6 space-y-4 animate-slide-in-up">
            <h2 className="text-xl font-bold text-[var(--color-text)]">{t.results}</h2>
            
            <div className="p-4 bg-[var(--color-bg)] rounded-lg">
                <h3 className="font-semibold text-[var(--color-text-secondary)]">{t.name}</h3>
                <p className="text-lg font-bold text-[var(--color-text)]">{result.name}</p>
            </div>
            
            <div className="p-4 bg-[var(--color-bg)] rounded-lg">
                <h3 className="font-semibold text-[var(--color-text-secondary)]">{t.uses}</h3>
                <ul className="list-disc list-inside text-[var(--color-text-secondary)] mt-1">
                    {result.uses.map((use, i) => <li key={i}>{use}</li>)}
                </ul>
            </div>
             <div className="p-4 bg-[var(--color-bg)] rounded-lg">
                <h3 className="font-semibold text-[var(--color-text-secondary)]">{t.sideEffects}</h3>
                <ul className="list-disc list-inside text-[var(--color-text-secondary)] mt-1">
                    {result.sideEffects.map((effect, i) => <li key={i}>{effect}</li>)}
                </ul>
            </div>
             <div className="p-4 bg-[var(--color-bg)] rounded-lg">
                <h3 className="font-semibold text-[var(--color-text-secondary)]">{t.dosage}</h3>
                <p className="text-[var(--color-text-secondary)] mt-1">{result.dosage}</p>
            </div>
             <div className="p-4 bg-yellow-100 rounded-lg">
                <h3 className="font-bold text-yellow-800">{t.warnings}</h3>
                <ul className="list-disc list-inside text-yellow-700 mt-1">
                    {result.warnings.map((warning, i) => <li key={i}>{warning}</li>)}
                </ul>
            </div>
             <div className="p-4 bg-red-100 border-l-4 border-red-500 rounded-r-lg">
              <h4 className="font-bold text-red-800">{t.disclaimerTitle}</h4>
              <p className="text-sm text-red-700 mt-1">{result.disclaimer}</p>
            </div>

           </div>
        )}
      </div>
    </div>
  );
};

export default MedicineScanner;