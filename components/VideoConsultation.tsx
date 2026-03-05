import React, { useState, useEffect } from 'react';
import type { Appointment } from '../types';
import {
    VideoCameraIcon,
    VideoCameraSlashIcon,
    MicrophoneIcon,
    MicrophoneSlashIcon,
    PhoneXMarkIcon,
    UserIcon,
} from './icons';
import { translations } from '../constants';

interface VideoConsultationProps {
  appointment: Appointment | null;
  onBack: () => void;
}

const t = translations.en;
const tc = t.videoConsult;

const VideoConsultation: React.FC<VideoConsultationProps> = ({ appointment, onBack }) => {
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [callStatus, setCallStatus] = useState<'connecting' | 'connected' | 'ended'>('connecting');

    const handleEndCall = () => {
        setCallStatus('ended');
        setTimeout(onBack, 1500); // Go back after a short delay
    }
    
    // Simulate connection
    // FIX: The `useState` hook was used incorrectly with a dependency array, which is the pattern for `useEffect`.
    // This has been corrected to use `useEffect` for handling the side effect of a timer.
    useEffect(() => {
        const timer = setTimeout(() => setCallStatus('connected'), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="max-w-6xl mx-auto animate-slide-in-up">
            <header className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">{tc.title}</h1>
                    <p className="text-sm text-[var(--color-text-secondary)]">with {appointment?.doctorName}</p>
                </div>
                 <div className="text-sm font-medium">
                    {callStatus === 'connecting' && <span className="text-yellow-600 animate-pulse">{tc.joining.replace('{doctorName}', '')}</span>}
                    {callStatus === 'connected' && <span className="text-green-600">{tc.connected}</span>}
                    {callStatus === 'ended' && <span className="text-red-600">{tc.callEnded}</span>}
                </div>
            </header>
            <div className="relative bg-gray-200 rounded-2xl shadow-lg aspect-video w-full flex items-center justify-center overflow-hidden">
                {/* Doctor's Video Placeholder */}
                <div className="flex flex-col items-center text-gray-500">
                    <UserIcon className="w-24 h-24 sm:w-32 sm:h-32 text-gray-400" />
                    <p className="mt-4 font-semibold text-lg">{appointment?.doctorName}</p>
                    <p className="text-sm text-gray-500">{appointment?.doctorSpecialty}</p>
                </div>

                {/* Patient's Self-view Placeholder */}
                 <div className={`absolute top-4 right-4 w-1/4 max-w-[120px] sm:max-w-[200px] aspect-video bg-gray-300 rounded-lg border-2 border-gray-400 flex items-center justify-center overflow-hidden transition-all duration-300 shadow-lg ${isVideoOff ? 'opacity-60' : 'opacity-100'}`}>
                    <div className="text-gray-600 text-center">
                        <UserIcon className="w-8 h-8 sm:w-10 sm:h-10 mx-auto" />
                        <p className="text-xs sm:text-sm mt-2">You</p>
                    </div>
                     {isVideoOff && (
                         <div className="absolute inset-0 bg-gray-300/80 flex items-center justify-center">
                            <VideoCameraSlashIcon className="w-6 h-6 text-gray-800" />
                         </div>
                     )}
                </div>

                {/* Call Controls */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-gray-100/90 to-transparent flex justify-center items-center space-x-3 sm:space-x-4">
                    <button
                        onClick={() => setIsMuted(!isMuted)}
                        className={`p-4 rounded-full transition-all duration-200 animate-button-press ${isMuted ? 'bg-red-600 hover:bg-red-500 text-white' : 'bg-black/10 hover:bg-black/20 text-gray-800'}`}
                        aria-label={isMuted ? tc.unmute : tc.mute}
                    >
                        {isMuted ? <MicrophoneSlashIcon className="w-5 h-5 sm:w-6 sm:h-6" /> : <MicrophoneIcon className="w-5 h-5 sm:w-6 sm:h-6" />}
                    </button>
                    <button
                        onClick={() => setIsVideoOff(!isVideoOff)}
                         className={`p-4 rounded-full transition-all duration-200 animate-button-press ${isVideoOff ? 'bg-red-600 hover:bg-red-500 text-white' : 'bg-black/10 hover:bg-black/20 text-gray-800'}`}
                        aria-label={isVideoOff ? tc.startVideo : tc.stopVideo}
                    >
                        {isVideoOff ? <VideoCameraSlashIcon className="w-5 h-5 sm:w-6 sm:h-6" /> : <VideoCameraIcon className="w-5 h-5 sm:w-6 sm:h-6" />}
                    </button>
                    <button
                        onClick={handleEndCall}
                        className="p-4 bg-red-600 rounded-full text-white hover:bg-red-500 transition-all duration-200 animate-button-press"
                        aria-label={tc.endCall}
                    >
                        <PhoneXMarkIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VideoConsultation;