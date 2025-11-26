import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { analyzeSymptoms, ScreeningResult } from '../services/geminiService';
import { Loader2, AlertTriangle, Moon, Ghost, Brain, Activity, CheckCircle } from 'lucide-react';

const Screening: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScreeningResult | null>(null);
  
  // Simple form state
  const [symptoms, setSymptoms] = useState({
    emotionalStress: 5, // 1-10
    sleepQuality: 5, // 1-10
    strangeDreams: false,
    feelingWatched: false,
    suddenAnxiety: false,
    physicalPain: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const data = await analyzeSymptoms(symptoms);
      setResult(data);
    } catch (err) {
      alert("Maaf, ralat berlaku semasa analisis. Sila cuba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-serif font-bold text-slate-900">Ujian Saringan Kendiri (Self-Check)</h1>
        <p className="text-slate-600 mt-2">Jawab dengan jujur untuk analisis AI yang tepat.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Tahap Tekanan Emosi (1-10)</label>
              <input 
                type="range" min="1" max="10" 
                value={symptoms.emotionalStress}
                onChange={(e) => setSymptoms({...symptoms, emotionalStress: parseInt(e.target.value)})}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>Tenang</span>
                <span>Sangat Tertekan</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Kualiti Tidur (1-10)</label>
              <input 
                type="range" min="1" max="10" 
                value={symptoms.sleepQuality}
                onChange={(e) => setSymptoms({...symptoms, sleepQuality: parseInt(e.target.value)})}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>Sangat Teruk</span>
                <span>Sangat Baik</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={symptoms.strangeDreams}
                  onChange={(e) => setSymptoms({...symptoms, strangeDreams: e.target.checked})}
                  className="h-5 w-5 text-emerald-600 rounded focus:ring-emerald-500"
                />
                <span className="text-slate-700">Kerap mengalami mimpi pelik/buruk</span>
              </label>

              <label className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={symptoms.feelingWatched}
                  onChange={(e) => setSymptoms({...symptoms, feelingWatched: e.target.checked})}
                  className="h-5 w-5 text-emerald-600 rounded focus:ring-emerald-500"
                />
                <span className="text-slate-700">Rasa diperhatikan walaupun bersendirian</span>
              </label>

              <label className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={symptoms.suddenAnxiety}
                  onChange={(e) => setSymptoms({...symptoms, suddenAnxiety: e.target.checked})}
                  className="h-5 w-5 text-emerald-600 rounded focus:ring-emerald-500"
                />
                <span className="text-slate-700">Anxiety/Gelisah tanpa sebab jelas</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Sakit fizikal yang tiada punca medikal (jika ada)</label>
              <textarea 
                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                rows={3}
                placeholder="Contoh: Sakit kepala selepas asar, berat bahu..."
                value={symptoms.physicalPain}
                onChange={(e) => setSymptoms({...symptoms, physicalPain: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-md transition disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Brain />}
              Analisis Sekarang
            </button>
          </form>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {!result && !loading && (
             <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
               <Activity size={48} className="mb-4 opacity-20" />
               <p>Keputusan analisis akan terpapar di sini</p>
             </div>
          )}

          {loading && (
             <div className="h-full flex flex-col items-center justify-center p-8 bg-white rounded-xl shadow-sm">
                <Loader2 size={48} className="text-emerald-500 animate-spin mb-4" />
                <p className="text-slate-600 font-medium">AI sedang menganalisis simptom anda...</p>
                <p className="text-xs text-slate-400 mt-2">Menyemak pangkalan data perubatan & spiritual</p>
             </div>
          )}

          {result && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-emerald-100 animate-fade-in">
              <div className={`p-6 ${
                result.category === 'SPIRITUAL_DISTURBANCE' ? 'bg-purple-50' : 
                result.category === 'MEDICAL_STRESS' ? 'bg-blue-50' : 'bg-orange-50'
              }`}>
                <div className="flex items-center gap-3 mb-2">
                  {result.category === 'SPIRITUAL_DISTURBANCE' && <Ghost className="text-purple-600" />}
                  {result.category === 'MEDICAL_STRESS' && <Brain className="text-blue-600" />}
                  {result.category === 'SLEEP_FATIGUE' && <Moon className="text-orange-600" />}
                  <h2 className="text-xl font-bold text-slate-900">
                    {result.category === 'SPIRITUAL_DISTURBANCE' ? 'Indikasi Gangguan Spiritual' : 
                     result.category === 'MEDICAL_STRESS' ? 'Tekanan Emosi Tinggi' : 'Keletihan Mental & Fizikal'}
                  </h2>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 mb-4">
                  <div className="bg-emerald-600 h-2.5 rounded-full" style={{ width: `${result.confidence}%` }}></div>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">{result.analysis}</p>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs">1</span>
                    Cadangan Ayat Al-Quran
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {result.recommendedVerses.map((v, i) => (
                      <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-800 text-sm rounded-full border border-emerald-100">{v}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs">2</span>
                    Amalan Zikir
                  </h3>
                  <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                    {result.zikir.map((z, i) => <li key={i}>{z}</li>)}
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs">3</span>
                    Langkah Penjagaan Diri
                  </h3>
                  <ul className="space-y-2">
                    {result.selfCareSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link to="/audio-generator" className="block w-full py-3 text-center bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition">
                    Dapatkan Audio Rawatan (RM25)
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Screening;