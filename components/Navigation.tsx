import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToDemo = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-blue-200 transition-all group-hover:scale-105 overflow-hidden">
            <svg viewBox="0 0 100 100" className="w-full h-full p-2" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Back Left Folder */}
              <path d="M15 35 L30 35 L33 38 L50 38 L50 65 L15 65 Z" fill="white" fillOpacity="0.4" />
              {/* Back Right Folder */}
              <path d="M50 35 L65 35 L68 38 L85 38 L85 65 L50 65 Z" fill="white" fillOpacity="0.4" />
              {/* Center Main Folder */}
              <path d="M28 30 L48 30 L53 35 L72 35 L72 70 L28 70 Z" fill="white" />
              {/* Connection Line & Dots */}
              <path d="M20 80 Q50 70 80 80" stroke="white" strokeWidth="3" strokeLinecap="round" />
              <circle cx="20" cy="80" r="3" fill="white" />
              <circle cx="50" cy="75" r="3" fill="white" />
              <circle cx="80" cy="80" r="3" fill="white" />
            </svg>
          </div>
          <span className={`font-black text-2xl tracking-tighter ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
            MOCA
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="font-medium text-slate-600 hover:text-blue-600 transition-colors">홈</a>
          <a href="#demo" onClick={scrollToDemo} className="font-medium text-slate-600 hover:text-blue-600 transition-colors cursor-pointer">기능 체험</a>
          <a href="https://play.google.com/store/apps/details?id=com.bigroad.moca" target="_blank" rel="noreferrer" className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-full font-bold transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            <Download size={18} />
            <span>앱 설치하기</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-4 md:hidden flex flex-col gap-4 shadow-xl">
          <a href="#" className="block p-4 hover:bg-slate-50 rounded-xl font-medium" onClick={() => setIsMobileMenuOpen(false)}>홈</a>
          <a href="#demo" className="block p-4 hover:bg-slate-50 rounded-xl font-medium cursor-pointer" onClick={scrollToDemo}>기능 체험</a>
          <a 
            href="https://play.google.com/store/apps/details?id=com.bigroad.moca" 
            target="_blank" 
            rel="noreferrer"
            className="block p-4 bg-blue-600 text-white text-center rounded-xl font-bold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            지금 다운로드
          </a>
        </div>
      )}
    </nav>
  );
};