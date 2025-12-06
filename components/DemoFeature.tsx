import React, { useState, useRef } from 'react';
import { Upload, Wand2, RefreshCw, AlertCircle, Image as ImageIcon, Download, Sparkles } from 'lucide-react';
import { editImageWithGemini } from '../services/geminiService';
import { LoadingState } from '../types';

export const DemoFeature: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const predefinedPrompts = [
    "카툰 캐릭터 스타일로 변환해줘",
    "전문적인 프로필 사진 느낌으로",
    "팝아트 스타일로 배경 변경",
    "따뜻한 파스텔톤 일러스트로"
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrorMsg("파일 크기는 5MB 이하여야 합니다.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setGeneratedImage(null);
        setErrorMsg('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;
    if (!prompt.trim()) {
      setErrorMsg("원하는 스타일을 입력해주세요.");
      return;
    }

    setStatus(LoadingState.LOADING);
    setErrorMsg('');

    try {
      const result = await editImageWithGemini(selectedImage, prompt);
      setGeneratedImage(result);
      setStatus(LoadingState.SUCCESS);
    } catch (e) {
      console.error(e);
      setStatus(LoadingState.ERROR);
      setErrorMsg("이미지 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    }
  };

  return (
    <section id="demo" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-600 rounded-full filter blur-[100px]"></div>
          <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-purple-600 rounded-full filter blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium">
             <Sparkles size={14} />
             <span>Web Lab Feature</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold">AI로 만드는 나만의 프로필</h2>
          <p className="text-slate-400 max-w-2xl mx-auto break-keep leading-relaxed">
            MOCA 앱의 프로필 설정에 사용할 수 있는 특별한 이미지를 미리 만들어보세요.<br />
            <b>Gemini 2.5</b>가 당신의 사진을 개성 있는 아트워크로 바꿔드립니다.
          </p>
          <p className="text-xs text-slate-500 pt-2">
            ※ 이 기능은 현재 웹사이트 체험존에서만 제공되며, 앱에는 추후 업데이트될 예정입니다.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-slate-800/50 backdrop-blur-lg rounded-3xl p-6 md:p-10 border border-slate-700 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Input Section */}
            <div className="space-y-6">
              <div 
                className={`relative group aspect-square rounded-2xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden
                  ${selectedImage ? 'border-blue-500 bg-slate-900' : 'border-slate-600 hover:border-blue-400 hover:bg-slate-700/50'}`}
                onClick={() => fileInputRef.current?.click()}
              >
                {selectedImage ? (
                  <img src={selectedImage} alt="Original" className="w-full h-full object-contain" />
                ) : (
                  <div className="text-center p-6">
                    <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <Upload className="text-blue-400" size={28} />
                    </div>
                    <p className="font-semibold text-lg text-slate-200">내 사진 업로드</p>
                    <p className="text-sm text-slate-400 mt-2">프로필로 사용할 사진을 선택하세요</p>
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />
                
                {selectedImage && (
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <span className="text-white font-medium flex items-center gap-2">
                      <RefreshCw size={18} /> 사진 변경
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-300">어떤 스타일로 변신할까요?</label>
                <div className="relative">
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="예: '사이버펑크 스타일로', '유화 느낌으로 그려줘'"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-4 pr-12 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <Wand2 className="text-blue-500" size={20} />
                  </div>
                </div>
                
                {/* Suggestions */}
                <div className="flex flex-wrap gap-2">
                  {predefinedPrompts.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => setPrompt(p)}
                      className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg text-xs text-slate-300 transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!selectedImage || status === LoadingState.LOADING}
                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg
                  ${!selectedImage || status === LoadingState.LOADING 
                    ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white hover:scale-[1.02]'}`}
              >
                {status === LoadingState.LOADING ? (
                  <>
                    <RefreshCw className="animate-spin" size={20} />
                    AI 프로필 생성 중...
                  </>
                ) : (
                  <>
                    <Wand2 size={20} />
                    나만의 프로필 만들기
                  </>
                )}
              </button>

              {errorMsg && (
                <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl flex items-start gap-3 text-red-200 text-sm">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>

            {/* Output Section */}
            <div className="relative aspect-square rounded-2xl bg-slate-900 border border-slate-700 flex flex-col items-center justify-center overflow-hidden">
               {status === LoadingState.LOADING && (
                 <div className="absolute inset-0 z-20 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4"></div>
                    <p className="text-blue-300 animate-pulse">이미지 변환 중...</p>
                 </div>
               )}

               {generatedImage ? (
                 <div className="relative w-full h-full group">
                   <img src={generatedImage} alt="Generated" className="w-full h-full object-contain" />
                   <div className="absolute bottom-4 right-4">
                      <a href={generatedImage} download="moca-profile-ai.png" className="bg-white text-slate-900 px-4 py-2 rounded-lg font-bold text-sm shadow-lg hover:bg-slate-100 flex items-center gap-2">
                        <Download size={16} /> 저장하기
                      </a>
                   </div>
                 </div>
               ) : (
                 <div className="text-center p-8 text-slate-600">
                    <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700 border-dashed">
                      <ImageIcon size={32} />
                    </div>
                    <p className="font-medium">결과물이 여기에 표시됩니다</p>
                    <p className="text-sm mt-2">AI가 만들어낸 특별한 프로필을 기대하세요</p>
                 </div>
               )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};