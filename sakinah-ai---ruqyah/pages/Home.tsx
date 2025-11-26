import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Music, Home as HomeIcon, Users, ArrowRight, CheckCircle, Smartphone } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="bg-slate-50">
      {/* Hero Section */}
      <div className="relative bg-emerald-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Mosque Abstract" 
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            Ketenangan Jiwa <br/>
            <span className="text-emerald-400">Dengan Sentuhan Teknologi</span>
          </h1>
          <p className="text-xl text-emerald-100 max-w-2xl mb-10">
            Sakinah AI membantu anda mengesan simptom gangguan spiritual, emosi, dan mental serta menyediakan solusi Ruqyah yang dipersonalisasi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/screening" 
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg font-bold text-lg transition shadow-lg flex items-center justify-center gap-2"
            >
              <Activity size={20} />
              Mula Saringan Diri
            </Link>
            <Link 
              to="/audio-generator" 
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-lg font-bold text-lg transition flex items-center justify-center gap-2"
            >
              <Music size={20} />
              Buat Audio Khas
            </Link>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-slate-900">Perkhidmatan Pintar Kami</h2>
          <p className="mt-4 text-slate-600">Teknologi AI yang memahami keperluan spiritual anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Activity className="h-8 w-8 text-emerald-600" />,
              title: "AI Screening",
              desc: "Analisis simptom automatik untuk membezakan stres, keletihan, atau gangguan.",
              link: "/screening"
            },
            {
              icon: <Music className="h-8 w-8 text-emerald-600" />,
              title: "Custom Audio",
              desc: "Penjana audio Ruqyah peribadi mengikut kesesuaian jiwa dan masa anda.",
              link: "/audio-generator"
            },
            {
              icon: <HomeIcon className="h-8 w-8 text-emerald-600" />,
              title: "Pagar Rumah",
              desc: "Panduan langkah demi langkah membersihkan kediaman dari gangguan.",
              link: "/house-cleansing"
            },
            {
              icon: <Users className="h-8 w-8 text-emerald-600" />,
              title: "Parenting Shield",
              desc: "Solusi khas untuk ibu bapa menangani gangguan pada anak-anak.",
              link: "/parenting"
            }
          ].map((feature, idx) => (
            <Link 
              key={idx} 
              to={feature.link}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 group"
            >
              <div className="bg-emerald-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-emerald-100 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 mb-4">{feature.desc}</p>
              <span className="text-emerald-600 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Cuba Sekarang <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* WhatsApp Bot Promo */}
      <div className="bg-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <span className="text-emerald-600 font-bold tracking-wider text-sm uppercase">Daily Companion</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mt-2 mb-6">
                Teman Ruqyah Harian di WhatsApp Anda
              </h2>
              <ul className="space-y-4 mb-8">
                {[
                  "Ayat perlindungan setiap pagi",
                  "Zikir penenang setiap malam",
                  "Reminder sunnah harian",
                  "Akses pantas ke 'Panic Button'"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle className="text-emerald-500 h-5 w-5" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold flex items-center gap-2 shadow-md transition">
                <Smartphone size={20} />
                Langgan Sekarang (RM15/bulan)
              </button>
            </div>
            <div className="flex-1 flex justify-center">
               <div className="relative w-64 h-[500px] bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-2xl overflow-hidden">
                  <div className="absolute top-0 w-full h-full bg-slate-100 flex flex-col pt-10 px-4">
                    <div className="bg-green-100 p-3 rounded-lg rounded-tl-none mb-4 self-start max-w-[85%] text-sm text-slate-800 shadow-sm">
                      <p className="font-bold text-green-800 text-xs mb-1">Sakinah Bot</p>
                      Assalamualaikum! 🌅 Masa untuk ayat perlindungan pagi. Amalkan Surah Al-Falaq 3x.
                    </div>
                     <div className="bg-green-100 p-3 rounded-lg rounded-tl-none mb-4 self-start max-w-[85%] text-sm text-slate-800 shadow-sm">
                       <p className="font-bold text-green-800 text-xs mb-1">Sakinah Bot</p>
                       Juga, jangan lupa zikir: "Bismillahi la yadhurru..."
                    </div>
                     <div className="bg-white p-3 rounded-lg rounded-tr-none mb-4 self-end max-w-[85%] text-sm text-slate-800 shadow-sm border border-slate-200">
                       Terima kasih Sakinah! Rasa lebih tenang hari ni.
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;