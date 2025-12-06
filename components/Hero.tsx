import React from 'react';
import { Download, Link as LinkIcon, FolderOpen, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToDemo = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium animate-fade-in-up">
              <LinkIcon size={14} />
              <span>심플한 링크 아카이빙</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-tight text-slate-900">
              흩어진 링크, <br />
              <span className="gradient-text">MOCA로 모으다.</span>
            </h1>
            
            <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              복사하고 붙여넣기만 하세요. 제목과 이미지가 자동으로 완성됩니다.
              인스타그램, 유튜브, 틱톡의 소중한 콘텐츠를 폴더별로 깔끔하게 정리하고,
              서버 저장 없이 내 폰에 안전하게 보관하세요.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="https://play.google.com/store/apps/details?id=com.bigroad.moca" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 font-bold text-lg w-full sm:w-auto justify-center"
              >
                <Download size={24} />
                <span>Google Play 다운로드</span>
              </a>
              <a 
                href="#demo"
                onClick={scrollToDemo}
                className="flex items-center gap-3 px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all font-bold text-lg w-full sm:w-auto justify-center cursor-pointer"
              >
                <span>AI 프로필 만들기 체험</span>
              </a>
            </div>
            
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-green-500"></div>
                 <p>로그인 불필요</p>
              </div>
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                 <p>오프라인 저장</p>
              </div>
            </div>
          </div>

          {/* Hero Image / Mockup */}
          <div className="flex-1 relative w-full max-w-lg lg:max-w-xl">
            <div className="absolute top-10 -right-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute -bottom-8 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            
            <div className="relative transform hover:scale-[1.02] transition-transform duration-500">
                {/* Phone Frame */}
                <div className="bg-white rounded-[3rem] border-8 border-slate-900 shadow-2xl overflow-hidden aspect-[9/19] mx-auto w-3/4 max-w-xs relative z-10">
                    
                    {/* App Header */}
                    <div className="bg-white px-6 pt-12 pb-4 border-b border-slate-100 sticky top-0 z-20">
                      <div className="flex items-center justify-between mb-4">
                         <span className="font-black text-2xl tracking-tight text-slate-900">MOCA</span>
                         <FolderOpen size={24} className="text-slate-400" />
                      </div>
                      <div className="bg-slate-100 rounded-xl px-4 py-3 text-slate-400 text-sm flex items-center gap-2">
                        <span>🔍</span> 제목, 내용, 태그로 검색
                      </div>
                    </div>

                    {/* App Content List */}
                    <div className="p-4 space-y-4 bg-slate-50 min-h-full">
                       {/* Item 1 */}
                       <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                          <div className="flex gap-3">
                             <div className="w-16 h-16 bg-slate-200 rounded-lg flex-shrink-0 overflow-hidden">
                                <img src="https://picsum.photos/100/100?random=1" className="w-full h-full object-cover" alt="thumb" />
                             </div>
                             <div className="flex-1 min-w-0">
                                <p className="text-xs text-slate-400 mb-1">instagram.com</p>
                                <h3 className="font-bold text-slate-800 text-sm truncate leading-tight">AI 트렌드: 역대 최강 코딩 AI 등장?</h3>
                                <p className="text-xs text-slate-500 mt-1">19시간 전</p>
                             </div>
                          </div>
                       </div>

                       {/* Item 2 */}
                       <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                          <div className="flex gap-3">
                             <div className="w-16 h-16 bg-blue-50 rounded-lg flex-shrink-0 flex items-center justify-center text-blue-500">
                                <LinkIcon size={24} />
                             </div>
                             <div className="flex-1 min-w-0">
                                <p className="text-xs text-slate-400 mb-1">threads.net</p>
                                <h3 className="font-bold text-slate-800 text-sm truncate leading-tight">개발자를 위한 생산성 툴 모음 10선</h3>
                                <p className="text-xs text-slate-500 mt-1">1일 전</p>
                             </div>
                          </div>
                       </div>

                       {/* Item 3 */}
                       <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                          <div className="flex gap-3">
                             <div className="w-16 h-16 bg-slate-200 rounded-lg flex-shrink-0 overflow-hidden">
                                <img src="https://picsum.photos/100/100?random=2" className="w-full h-full object-cover" alt="thumb" />
                             </div>
                             <div className="flex-1 min-w-0">
                                <p className="text-xs text-slate-400 mb-1">youtube.com</p>
                                <h3 className="font-bold text-slate-800 text-sm truncate leading-tight">주식 투자 기초 강의 1화</h3>
                                <p className="text-xs text-slate-500 mt-1">2일 전</p>
                             </div>
                          </div>
                       </div>

                       {/* FAB */}
                       <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                          <div className="w-14 h-14 bg-blue-500 rounded-full shadow-xl flex items-center justify-center text-white hover:scale-110 transition-transform cursor-pointer">
                             <span className="text-2xl font-light">+</span>
                          </div>
                       </div>
                    </div>
                </div>

                {/* Decor elements */}
                <div className="absolute top-1/3 -right-8 bg-white p-3 rounded-xl shadow-lg animate-bounce duration-[3000ms] hidden lg:block">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-xs font-bold text-slate-700">자동 저장 완료!</span>
                   </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};