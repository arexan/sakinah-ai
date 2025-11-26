import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Shield, Activity, Home as HomeIcon, Music, Users, AlertCircle } from 'lucide-react';

const Layout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Utama', path: '/', icon: <HomeIcon size={18} /> },
    { name: 'Ujian Saringan', path: '/screening', icon: <Activity size={18} /> },
    { name: 'Audio Custom', path: '/audio-generator', icon: <Music size={18} /> },
    { name: 'Pagar Rumah', path: '/house-cleansing', icon: <Shield size={18} /> },
    { name: 'Keibubapaan', path: '/parenting', icon: <Users size={18} /> },
    { name: 'Pakej', path: '/pricing', icon: <Shield size={18} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      {/* Navigation */}
      <nav className="bg-emerald-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                <Shield className="h-8 w-8 text-emerald-400" />
                <span className="font-serif font-bold text-xl tracking-wide text-white">Sakinah AI</span>
              </Link>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-2
                    ${location.pathname === item.path 
                      ? 'bg-emerald-800 text-emerald-100' 
                      : 'text-emerald-100 hover:bg-emerald-700 hover:text-white'}`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
              <Link 
                to="/emergency" 
                className="ml-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full text-sm font-bold flex items-center gap-2 shadow-lg animate-pulse"
              >
                <AlertCircle size={16} />
                SOS
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-emerald-200 hover:text-white hover:bg-emerald-700 focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-emerald-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-emerald-100 hover:text-white hover:bg-emerald-700 flex items-center gap-2"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
              <Link 
                to="/emergency"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 mt-4 rounded-md text-base font-bold text-white bg-red-600 hover:bg-red-700 flex items-center gap-2 text-center justify-center"
              >
                <AlertCircle size={20} />
                MOD KECEMASAN
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-6 w-6 text-emerald-500" />
                <span className="text-xl font-bold text-white">Sakinah AI</span>
              </div>
              <p className="text-sm text-slate-400">
                Menggabungkan teknologi kepintaran buatan dengan amalan perubatan Islam yang syarie untuk kesejahteraan jiwa dan spiritual anda.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Pautan Pantas</h3>
              <ul className="space-y-2">
                <li><Link to="/screening" className="hover:text-emerald-400">Ujian Saringan</Link></li>
                <li><Link to="/audio-generator" className="hover:text-emerald-400">Audio Rukyah</Link></li>
                <li><Link to="/pricing" className="hover:text-emerald-400">Harga Pakej</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Hubungi Kami</h3>
              <p className="text-sm text-slate-400 mb-2">Perlukan bantuan teknikal atau nasihat lanjut?</p>
              <a href="#" className="text-emerald-400 hover:text-emerald-300">support@sakinah.ai</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Sakinah AI. All rights reserved. Penafian: Aplikasi ini adalah ikhtiar tambahan dan tidak menggantikan rawatan perubatan profesional.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;