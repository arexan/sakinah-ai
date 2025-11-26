import React from 'react';
import { Check, Shield, Package, Smartphone, Video } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <div className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-emerald-600 tracking-wide uppercase">Pakej & Harga</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Pelaburan Untuk Ketenangan Jiwa
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            Pilih pakej yang sesuai dengan keperluan spiritual anda dan keluarga.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Basic / Ala Carte */}
          <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition border border-slate-200 overflow-hidden">
            <div className="p-8">
              <h3 className="text-lg font-medium text-slate-900">Servis Ala-Carte</h3>
              <p className="mt-4 text-sm text-slate-500">Pilih apa yang anda perlukan sahaja.</p>
              <div className="mt-6 space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-slate-700">Custom Audio Ruqyah</span>
                  <span className="font-bold text-slate-900">RM15 - RM50</span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-slate-700">Video Rukyah Custom</span>
                  <span className="font-bold text-slate-900">RM40 - RM80</span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-slate-700">AI Screening Detailed</span>
                  <span className="font-bold text-slate-900">RM25</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-6">
              <button className="w-full bg-white border border-slate-300 text-slate-700 rounded-lg py-2 hover:bg-slate-100 transition font-medium">
                Lihat Katalog
              </button>
            </div>
          </div>

          {/* Subscription */}
          <div className="bg-white rounded-2xl shadow-xl border-2 border-emerald-500 overflow-hidden transform scale-105 z-10">
             <div className="bg-emerald-500 text-center py-2 text-white text-xs font-bold uppercase tracking-wider">
               Paling Popular
             </div>
            <div className="p-8">
              <h3 className="text-lg font-medium text-slate-900">Daily Companion (WhatsApp)</h3>
              <p className="mt-4 flex items-baseline text-slate-900">
                <span className="text-4xl font-extrabold tracking-tight">RM15</span>
                <span className="ml-1 text-xl font-semibold text-slate-500">/bulan</span>
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  'Bot peringatan zikir harian',
                  'Ayat perlindungan setiap pagi',
                  'Akses "Panic Button" premium',
                  'Tips sunnah ringkas',
                  'Diskaun 10% produk lain'
                ].map((feat, i) => (
                  <li key={i} className="flex">
                    <Check className="flex-shrink-0 w-5 h-5 text-emerald-500" />
                    <span className="ml-3 text-sm text-slate-700">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 p-6">
              <button className="w-full bg-emerald-600 text-white rounded-lg py-3 hover:bg-emerald-700 transition font-bold shadow-md">
                Langgan Sekarang
              </button>
            </div>
          </div>

          {/* Bundle */}
          <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition border border-slate-200 overflow-hidden">
            <div className="p-8">
              <h3 className="text-lg font-medium text-slate-900">Rukyah Digital Kit</h3>
              <p className="mt-4 flex items-baseline text-slate-900">
                <span className="text-4xl font-extrabold tracking-tight">RM99</span>
                <span className="ml-1 text-xl font-semibold text-slate-500">one-time</span>
              </p>
              <p className="mt-2 text-xs text-emerald-600 font-medium">Jimat RM45 berbanding beli asing</p>
              <ul className="mt-6 space-y-4">
                {[
                  '1x Audio Rukyah Personal',
                  '1x Video Rukyah Penenang',
                  'E-book Panduan Lengkap',
                  'Jadual Amalan 7 Hari',
                  'WhatsApp Support (7 Hari)'
                ].map((feat, i) => (
                  <li key={i} className="flex">
                    <Check className="flex-shrink-0 w-5 h-5 text-emerald-500" />
                    <span className="ml-3 text-sm text-slate-700">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 p-6">
              <button className="w-full bg-slate-900 text-white rounded-lg py-2 hover:bg-slate-800 transition font-medium">
                Beli Kit Lengkap
              </button>
            </div>
          </div>

        </div>

        {/* Coaching Upsell */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-emerald-900 rounded-2xl shadow-2xl overflow-hidden">
          <div className="px-6 py-12 md:p-12 text-center md:text-left md:flex md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white">AI Spiritual Coaching</h3>
              <p className="mt-2 text-emerald-100 max-w-xl">
                Sesi one-to-one untuk analisis mendalam simptom dan gangguan dengan bantuan AI dan pakar rujuk. Termasuk pelan tindakan 14 hari.
              </p>
            </div>
            <div className="mt-8 md:mt-0">
               <button className="px-8 py-3 bg-white text-emerald-900 rounded-lg font-bold hover:bg-emerald-50 transition shadow-lg">
                 Tempah Sesi (RM150)
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;