import React from 'react';
import { Share2, FolderTree, ShieldCheck, Image, DatabaseBackup, Search } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    title: "공유하기로 자동 저장",
    description: "인스타그램, 쇼핑앱, 넷플릭스 등에서 '공유하기'로 MOCA를 선택만 하세요. 제목과 이미지를 자동으로 불러와 번거로운 입력 없이 1초 만에 저장됩니다.",
    icon: <Share2 className="w-6 h-6 text-blue-500" />
  },
  {
    title: "깔끔한 폴더 정리",
    description: "뒤죽박죽 섞인 링크들을 폴더별로 드래그하여 정리하세요. 카테고리 이동도 터치 한 번이면 충분합니다.",
    icon: <FolderTree className="w-6 h-6 text-yellow-500" />
  },
  {
    title: "로그인 NO, 서버 NO",
    description: "회원가입 절차도, 내 정보가 서버에 저장될 걱정도 없습니다. 오직 당신의 폰에만 안전하게 저장됩니다.",
    icon: <ShieldCheck className="w-6 h-6 text-green-500" />
  },
  {
    title: "인스타 이미지 저장",
    description: "인스타그램의 감성적인 이미지, 이제 링크와 함께 원본 화질로 저장하고 관리할 수 있습니다.",
    icon: <Image className="w-6 h-6 text-pink-500" />
  },
  {
    title: "데이터 백업 & 복원",
    description: "폰을 바꿔도 걱정 마세요. 간편한 백업 기능으로 소중한 링크 컬렉션을 그대로 옮길 수 있습니다.",
    icon: <DatabaseBackup className="w-6 h-6 text-purple-500" />
  },
  {
    title: "강력한 검색 기능",
    description: "제목, 내용, 태그 검색을 통해 수천 개의 링크 속에서도 원하는 정보를 1초 만에 찾아냅니다.",
    icon: <Search className="w-6 h-6 text-indigo-500" />
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-black text-slate-900 mb-6">
            왜 MOCA여야 할까요?
          </h2>
          <p className="text-lg text-slate-600">
            단순한 북마크를 넘어, 나만의 지식 창고를 만드세요.<br className="hidden md:block"/>
            MOCA는 가장 심플하고 안전한 링크 관리 도구입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-3xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-blue-100 hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-100">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed break-keep">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};