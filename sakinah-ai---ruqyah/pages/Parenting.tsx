import React, { useState } from 'react';
import { generateParentingAdvice, ParentingAdvice } from '../services/geminiService';
import { Users, Heart, Sparkles, Brain, Loader2 } from 'lucide-react';

const Parenting: React.FC = () => {
  const [concern, setConcern] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<ParentingAdvice | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await generateParentingAdvice(concern);
      setAdvice(res);
    } catch (e) {
      alert("Error generating advice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-8 rounded-2xl mb-10 text-center border border-pink-100">
        <h1 className="text-3xl font-serif font-bold text-slate-900">Parenting Anti-Gangguan</h1>
        <p className="text-slate-600 mt-2">Gabungan pendekatan psikologi kanak-kanak & perlindungan spiritual.</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
        <form onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-slate-700 mb-2">Apakah kerisauan anda tentang anak?</label>
          <div className="relative">
            <textarea
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
              className="w-full p-4 border border-slate-300 rounded-lg focus:ring-purple-500 h-32"
              placeholder="Contoh: Anak saya umur 4 tahun tiba-tiba takut masuk bilik air dan sering menangis histeria waktu tengah malam..."
            ></textarea>
            <button 
              type="submit" 
              disabled={loading || !concern}
              className="absolute bottom-4 right-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold text-sm shadow flex items-center gap-2"
            >
              {loading ? <Loader2 size={16} className="animate-spin"/> : <Sparkles size={16} />}
              Dapatkan Nasihat
            </button>
          </div>
        </form>
      </div>

      {advice && (
        <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4 text-purple-700">
              <Brain size={24} />
              <h3 className="font-bold text-lg">Analisis Punca</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">{advice.rootCauseAnalysis}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4 text-red-600">
              <Heart size={24} />
              <h3 className="font-bold text-lg">Tindakan Segera</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">{advice.immediateAction}</p>
          </div>

          <div className="bg-emerald-50 p-6 rounded-xl shadow-sm border border-emerald-100 md:col-span-2">
            <div className="flex items-center gap-2 mb-4 text-emerald-800">
              <Sparkles size={24} />
              <h3 className="font-bold text-lg">Rutin Spiritual (Amalan)</h3>
            </div>
            <p className="text-emerald-900 text-sm font-medium leading-relaxed mb-2 bg-white/50 p-4 rounded-lg">
              {advice.spiritualRoutine}
            </p>
            <div className="mt-4 pt-4 border-t border-emerald-200">
               <h4 className="font-bold text-emerald-800 mb-1 text-sm">Tip Psikologi Tambahan:</h4>
               <p className="text-emerald-700 text-sm italic">{advice.psychologicalTip}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Parenting;