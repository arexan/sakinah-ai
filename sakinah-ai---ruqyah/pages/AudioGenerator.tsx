import React, { useState } from 'react';
import { Play, Download, Music, Sliders } from 'lucide-react';

const AudioGenerator: React.FC = () => {
  const [generated, setGenerated] = useState(false);
  const [config, setConfig] = useState({
    recitation: 'al-fatihah',
    tempo: 'medium',
    voice: 'soothing',
    duration: '10'
  });

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate generation delay
    setTimeout(() => {
      setGenerated(true);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-serif font-bold text-slate-900">Penjana Audio Rukyah Personal</h1>
        <p className="text-slate-600 mt-2">Sesuaikan bacaan mengikut keperluan jiwa anda menggunakan teknologi AI Voice.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Config Form */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Pilihan Surah / Ayat</label>
              <select 
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-emerald-500"
                value={config.recitation}
                onChange={(e) => setConfig({...config, recitation: e.target.value})}
              >
                <option value="al-fatihah">Surah Al-Fatihah (Pembuka)</option>
                <option value="ayat-kursi">Ayat Kursi (Perlindungan)</option>
                <option value="3-qul">3 Qul (Benteng Diri)</option>
                <option value="al-baqarah-full">Al-Baqarah (Pagar Rumah)</option>
                <option value="yasin">Yasin (Ketenangan Hati)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Tempo Bacaan</label>
              <div className="grid grid-cols-3 gap-3">
                {['Slow', 'Medium', 'Fast'].map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setConfig({...config, tempo: t.toLowerCase()})}
                    className={`py-2 px-4 rounded-lg border text-sm font-medium transition ${
                      config.tempo === t.toLowerCase() 
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-700' 
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Nada Suara AI</label>
              <select 
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-emerald-500"
                value={config.voice}
                onChange={(e) => setConfig({...config, voice: e.target.value})}
              >
                <option value="deep">Deep & Authoritative (Tegas)</option>
                <option value="soothing">Soothing & Calm (Lembut)</option>
                <option value="ustaz">Ustaz Style (Bertaranum)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Durasi Loop</label>
              <input 
                type="range" min="5" max="60" step="5"
                value={config.duration}
                onChange={(e) => setConfig({...config, duration: e.target.value})}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="text-right text-sm text-emerald-600 font-bold">{config.duration} Minit</div>
            </div>

            <button type="submit" className="w-full py-4 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition flex items-center justify-center gap-2">
              <Sliders size={20} />
              Jana Audio (Preview)
            </button>
          </form>
        </div>

        {/* Player / Preview */}
        <div className="flex flex-col items-center justify-center">
          {!generated ? (
            <div className="text-center text-slate-400">
              <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Music size={48} className="opacity-20" />
              </div>
              <p>Sila tetapkan konfigurasi dan tekan 'Jana Audio' untuk mendengar pratonton.</p>
            </div>
          ) : (
            <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg border border-emerald-100 animate-fade-in">
              <div className="aspect-square bg-emerald-900 rounded-xl mb-6 relative overflow-hidden flex items-center justify-center">
                 <img src="https://picsum.photos/400/400?grayscale" className="absolute inset-0 opacity-20 object-cover w-full h-full" alt="cover" />
                 <Music size={64} className="text-emerald-400 relative z-10" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-1 capitalize">{config.recitation.replace('-', ' ')}</h3>
              <p className="text-sm text-slate-500 mb-6 capitalize">{config.voice} Voice • {config.tempo} Tempo</p>

              <div className="flex items-center justify-between mb-8">
                 <button className="text-slate-400 hover:text-emerald-600"><Play size={24} className="rotate-180" /></button>
                 <button className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-105 transition">
                   <Play size={32} fill="white" className="ml-1" />
                 </button>
                 <button className="text-slate-400 hover:text-emerald-600"><Play size={24} /></button>
              </div>

              <div className="bg-emerald-50 p-4 rounded-lg text-center">
                <p className="text-sm text-slate-600 mb-3">Ini adalah pratonton 30 saat.</p>
                <button className="w-full py-2 bg-emerald-600 text-white rounded font-medium flex items-center justify-center gap-2 hover:bg-emerald-700">
                  <Download size={18} />
                  Beli Full Audio (RM15)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AudioGenerator;