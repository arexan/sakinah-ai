import React, { useState } from 'react';
import { generateHouseCleansingPlan, HouseCleansingPlan } from '../services/geminiService';
import { Home, Loader2, MapPin, Clock, BookOpen } from 'lucide-react';

const HouseCleansing: React.FC = () => {
  const [desc, setDesc] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<HouseCleansingPlan | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc) return;
    setLoading(true);
    try {
      const result = await generateHouseCleansingPlan(desc);
      setPlan(result);
    } catch (err) {
      alert("Gagal menjana laporan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-serif font-bold text-slate-900">Laporan Pagar Rumah AI</h1>
        <p className="text-slate-600 mt-2">Dapatkan panduan khusus untuk membersihkan kediaman anda dari gangguan.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Input */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
          <form onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-slate-700 mb-2">Deskripsi Rumah & Gangguan</label>
            <p className="text-xs text-slate-500 mb-3">Sila nyatakan jenis rumah (Teres/Apartment), bilangan bilik, dan kawasan yang rasa 'berat' atau panas.</p>
            <textarea
              className="w-full h-48 p-3 border border-slate-300 rounded-lg focus:ring-emerald-500 mb-4 text-sm"
              placeholder="Contoh: Rumah teres 2 tingkat. Bilik belakang tingkat atas rasa panas dan anak selalu menangis di situ waktu maghrib..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            ></textarea>
            <button 
              type="submit" 
              disabled={loading || !desc}
              className="w-full py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Home size={18} />}
              Jana Laporan
            </button>
          </form>
        </div>

        {/* Output */}
        <div className="lg:col-span-2">
          {!plan && !loading && (
             <div className="h-64 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
               <MapPin size={48} className="mb-4 opacity-20" />
               <p>Laporan akan muncul di sini</p>
             </div>
          )}

          {plan && (
            <div className="bg-white rounded-xl shadow-lg border border-emerald-100 overflow-hidden">
              <div className="bg-emerald-50 p-6 border-b border-emerald-100">
                <h2 className="text-xl font-bold text-emerald-900 mb-2">Ringkasan Analisis</h2>
                <p className="text-slate-700 text-sm leading-relaxed">{plan.summary}</p>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Langkah-langkah Pembersihan (Step-by-Step)</h3>
                <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                  {plan.steps.map((step, idx) => (
                    <div key={idx} className="relative pl-10">
                      <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center font-bold text-emerald-600 text-sm z-10">
                        {idx + 1}
                      </div>
                      <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 hover:border-emerald-200 transition">
                        <div className="flex justify-between items-start mb-2">
                           <h4 className="font-bold text-slate-900">{step.area}</h4>
                           <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded flex items-center gap-1">
                             <Clock size={12} /> {step.time}
                           </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-3">{step.action}</p>
                        <div className="flex items-start gap-2 bg-white p-3 rounded border border-slate-200">
                          <BookOpen size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="text-xs font-bold text-emerald-700 uppercase block">Bacaan Disarankan:</span>
                            <span className="text-sm text-slate-800 italic">"{step.recitation}"</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HouseCleansing;