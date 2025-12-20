import React from 'react';
import { Users, Activity, BarChart3, ClipboardCheck } from 'lucide-react';

const features = [
  {
    icon: <Users className="w-8 h-8 text-cyan-400" />,
    title: 'AI 팀 빌딩 & 대진표',
    desc: '학생들의 실력 데이터를 분석해 가장 공정한 팀을 1초 만에 편성합니다. 체육대회 토너먼트 대진표도 클릭 한 번으로 완성하세요.',
    image: '/class_a.jpg' // public 폴더에 이 사진이 있어야 합니다!
  },
  {
    icon: <Activity className="w-8 h-8 text-cyan-400" />,
    title: '실시간 점수 기록판',
    desc: '태블릿 터치 한 번으로 득점, 공격 성공률을 기록합니다. 복잡한 배구 기록지 대신 직관적인 UI를 사용해보세요.',
    image: '/photo1.jpg' // public 폴더에 이 사진이 있어야 합니다!
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-cyan-400" />,
    title: '데이터 시각화',
    desc: '우리 반의 경기 데이터를 프로 스포츠 중계처럼 멋진 차트로 보여줍니다. 학생들에게 자신의 활약상을 데이터로 증명해주세요.',
    image: '/class_a.jpg'
  },
  {
    icon: <ClipboardCheck className="w-8 h-8 text-cyan-400" />,
    title: '학생 관리 & 피드백',
    desc: '수업 태도부터 경기 기록까지 개인별 포트폴리오가 자동으로 생성됩니다. 생기부 작성 시간이 절반으로 줄어듭니다.',
    image: '/photo1.jpg'
  }
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        
        {/* 제목 섹션 수정됨 */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            J-IVE <span className="text-cyan-400">솔루션</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            배구 수업부터 학교 체육대회까지,<br/>
            현장 교사의 고민을 해결하는 맞춤형 프로그램을 제공합니다.
          </p>
        </div>

        {/* 카드 섹션 (사진 포함 디자인) */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition-all duration-300 group">
              
              {/* 이미지 영역 */}
              <div className="h-56 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent z-10" />
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    // 사진 로딩 실패시 보여줄 색상 박스
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement.style.backgroundColor = '#1f2937'; 
                  }} 
                />
              </div>

              {/* 텍스트 설명 영역 */}
              <div className="p-8 relative z-20 -mt-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-gray-800 p-3 rounded-xl shadow-lg border border-gray-700">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
                </div>
                <p className="text-lg text-gray-400 leading-relaxed pl-1">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
