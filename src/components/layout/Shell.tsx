import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Heart, 
  ShieldCheck, 
  LayoutDashboard, 
  User, 
  Menu, 
  X, 
  MessageCircle,
  Leaf,
  Info
} from 'lucide-react';

interface ShellProps {
  children: React.ReactNode;
  userIdentified?: boolean;
}

export default function Shell({ children, userIdentified }: ShellProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const getActivePortal = () => {
    if (location.pathname === '/donor') return 'donor';
    if (location.pathname === '/admin') return 'admin';
    return 'public';
  };

  const activePortal = getActivePortal();

  const navItems = [
    { name: 'Mission', icon: Info, path: '/', portal: 'public' },
    { name: 'Donate', icon: Heart, path: '/donor', portal: 'donor' },
    { name: 'Admin', icon: ShieldCheck, path: '/admin', portal: 'admin' },
  ];

  return (
    <div id="app-shell" className="min-h-screen flex flex-col font-sans selection:bg-brand-primary/20 bg-[#0A0D0C] text-[#E0E7E1]">
      <div className="immersive-bg" />
      
      {/* Header Section */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-emerald-800 rounded-full flex items-center justify-center border border-white/20">
                <Leaf className="w-5 h-5 text-white/80" />
              </div>
              <h1 className="text-3xl font-serif tracking-[0.2em] font-light text-white uppercase">
                Samvedana
              </h1>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <div className="flex gap-6 text-sm uppercase tracking-widest font-medium">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`transition-colors ${
                      activePortal === item.portal 
                        ? 'text-emerald-400' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-b from-emerald-400 to-teal-400"></div>
                <span className="text-sm font-medium">
                  {activePortal === 'admin' ? 'Admin Portal' : activePortal === 'donor' ? 'Donor Portal' : 'Public Access'}
                </span>
              </div>
            </nav>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden p-2 text-gray-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-8 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePortal}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-4 sm:px-6 lg:px-10 py-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 border-t border-white/5 bg-black/20">
        <div className="mb-4 md:mb-0 uppercase tracking-widest text-center md:text-left">
          © 2026 SAMVEDANA | EMOTIONAL RESONANCE ENGINE | ACADEMIC SIMULATION
        </div>
        <div className="flex gap-6 uppercase tracking-widest">
          <span className="hover:text-gray-400 cursor-pointer">Trust Registry</span>
          <span className="hover:text-gray-400 cursor-pointer">Help Center Alpha</span>
          <span className="hover:text-gray-400 cursor-pointer">Privacy Protocol</span>
        </div>
      </footer>
    </div>
  );
}
