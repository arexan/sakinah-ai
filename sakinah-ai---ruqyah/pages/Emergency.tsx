import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Play, Pause, Volume2, Wind } from 'lucide-react';

const Emergency: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [breathingStep, setBreathingStep] = useState('Tarik Nafas'); // Tarik, Tahan, Hembus
  const [timer, setTimer] = useState(4);

  // Breathing technique animation logic (4-7-8 technique simplified to 4-4-4)
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1) {
          if (breathingStep === 'Tarik Nafas') {
            setBreathingStep('Tahan');
            return 4;
          } else if (breathingStep === 'Tahan') {
            setBreathingStep('Hembus');
            return 4;
          } else {
            setBreathingStep('Tarik Nafas');
            return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [breathingStep]);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-emerald-900/20 to-slate-900 z-0"></div>
      
      {/* Header */}
      <div className="relative z-10 p-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
          <span className="font-bold tracking-wider">MOD KECEMASAN</span>
        </div>
        <Link to="/" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition">
          <X size={24} />
        </Link>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center relative z-10 px-4">
        
        {/* Breathing Circle */}
        <div className="mb-12 relative">
          <div className={`w-64 h-64 rounded-full border-4 flex items-center justify-center transition-all duration-1000 ${
            breathingStep === 'Tarik Nafas' ? 'border-emerald-400 scale-110' : 
            breathingStep === 'Tahan' ? 'border-blue-400 scale-105' : 'border-slate-500 scale-95'
          }`}>
             <div className="text-center">
               <Wind size={48} className="mx-auto mb-4 opacity-50" />
               <h2 className="text-3xl font-bold mb-2">{breathingStep}</h2>
               <span className="text-6xl font-mono">{timer}</span>
             </div>
          </div>
          <p className="text-center text-slate-400 mt-6">Ikut rentak ini untuk menenangkan degupan jantung.</p>
        </div>

        {/* Quick Audio Player */}
        <div className="w-full max-w-md bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-emerald-500/20 p-3 rounded-lg">
              <Volume2 className="text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold">Ayat Kursi & Zikir Penenang</h3>
              <p className="text-xs text-slate-400">Suara: Ustaz Hanafiah (AI Generated)</p>
            </div>
          </div>
          
          <div className="bg-slate-800 h-1.5 rounded-full mb-6 overflow-hidden">
            <div className={`bg-emerald-500 h-full transition-all duration-[2000ms] ${isPlaying ? 'w-full' : 'w-10'}`}></div>
          </div>

          <div className="flex justify-center gap-6">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 bg-emerald-500 hover:bg-emerald-400 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/30 transition transform hover:scale-105"
            >
              {isPlaying ? <Pause fill="white" size={28} /> : <Play fill="white" size={28} className="ml-1" />}
            </button>
          </div>
        </div>

        {/* Emergency Dua */}
        <div className="mt-8 text-center max-w-md">
          <p className="text-xl font-serif italic text-emerald-200 mb-2">"Hasbunallahu wa ni'mal wakil"</p>
          <p className="text-sm text-slate-400">Cukuplah Allah sebagai penolong kami, dan Allah adalah sebaik-baik pelindung.</p>
        </div>

      </div>
    </div>
  );
};

export default Emergency;