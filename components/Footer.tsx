import React from 'react';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg overflow-hidden">
                <svg viewBox="0 0 100 100" className="w-full h-full p-1.5" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Back Left Folder */}
                  <path d="M15 35 L30 35 L33 38 L50 38 L50 65 L15 65 Z" fill="white" fillOpacity="0.4" />
                  {/* Back Right Folder */}
                  <path d="M50 35 L65 35 L68 38 L85 38 L85 65 L50 65 Z" fill="white" fillOpacity="0.4" />
                  {/* Center Main Folder */}
                  <path d="M28 30 L48 30 L53 35 L72 35 L72 70 L28 70 Z" fill="white" />
                  {/* Connection Line & Dots */}
                  <path d="M20 80 Q50 70 80 80" stroke="white" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="20" cy="80" r="4" fill="white" />
                  <circle cx="50" cy="75" r="4" fill="white" />
                  <circle cx="80" cy="80" r="4" fill="white" />
                </svg>
              </div>
              <span className="text-white font-bold text-xl tracking-tight">MOCA</span>
            </div>
            <p className="text-sm max-w-xs mx-auto md:mx-0 leading-relaxed text-slate-500">
              BigRoad Inc.<br />
              당신의 소중한 순간을 가장 아름답게 기록하고 정리합니다.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-400 transition-colors"><Instagram size={24} /></a>
            <a href="#" className="hover:text-blue-400 transition-colors"><Twitter size={24} /></a>
            <a href="#" className="hover:text-blue-400 transition-colors"><Facebook size={24} /></a>
            <a href="mailto:support@bigroad.com" className="hover:text-blue-400 transition-colors"><Mail size={24} /></a>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-600">
          &copy; {new Date().getFullYear()} BigRoad Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};