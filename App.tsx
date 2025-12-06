import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { DemoFeature } from './components/DemoFeature';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200 selection:text-blue-900">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <DemoFeature />
        {/* Call to Action Bar */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16 text-center text-white">
           <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-black mb-6">지금 바로 MOCA로 링크를 정리하세요</h2>
              <p className="text-blue-100 mb-8 max-w-xl mx-auto text-lg">
                매일 쌓이는 유용한 정보들, 더 이상 잃어버리지 마세요.<br className="hidden md:block"/>
                지금 다운로드하고 스마트한 링크 관리를 시작하세요.
              </p>
              <a 
                href="https://play.google.com/store/apps/details?id=com.bigroad.moca" 
                target="_blank" 
                rel="noreferrer"
                className="inline-block bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-xl hover:bg-blue-50 transition-colors shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                무료로 설치하기
              </a>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;