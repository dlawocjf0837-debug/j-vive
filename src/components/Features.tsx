import React from 'react';
import { Users, Activity, BarChart3, ClipboardCheck } from 'lucide-react';

const features = [
  {
    icon: <Users className="w-8 h-8 text-cyan-400" />,
    title: 'AI 팀 빌딩 & 대진표',
    desc: '학생들의 실력 데이터를 분석해 가장 공정한 팀을 1초 만에 편성합니다. 체육대회 토너먼트 대진표도 클릭 한 번으로 완성하세요.',
    image: '/class_a.jpg' // public 폴더에 있는 사진 이름으로 바꾸세요!
  },
  {
    icon: <Activity className="w-8 h-8 text-cyan-400" />,
    title: '실시간 점수 기록판',
    desc: '태블릿 터치 한 번으로 득점, 공격 성공률을 기록합니다. 복잡한 배구 기록지 대신 직관적인 UI를 사용해보세요.',
    image: '/photo1.jpg' // 사진 이름 변경
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-cyan-400" />,
    title: '데이터 시각화',
    desc: '우리 반의 경기 데이터를 프로 스포츠 중계처럼 멋진 차트로 보여줍니다. 학생들에게 자신의 활약상을 데이터로 증명해주세요.',
    image: '/class_a.jpg' // 사진 이름 변경
  },
  {
    icon: <ClipboardCheck className="w-8 h-8 text-cyan-400" />,
    title: '학생 관리 & 피드백',
    desc: '수업 태도부터 경기 기록까지 개인별 포트폴리오가 자동으로 생성됩니다. 생기부 작성 시간이 절반으로 줄어듭니다.',
    image: '/photo1.jpg' // 사진 이름 변경
  }
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">주요 기능</h2>
          <p className="text-xl text-gray-400">체육 교사를 위해 설계된 강력한 도구</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-cyan-500/50 transition-all duration-300 group">
              {/* 기능 이미지 영역 (높이 조절 가능: h-64) */}
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10" />
                {/* 실제 이미지가 없을 땐 회색 박스 대신 예비 이미지를 보여줌 */}
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {e.currentTarget.src = "https://images.unsplash.com/photo-1593787406536-3676a152d913?auto=format&fit=crop&q=80"}} // 에러시 기본 이미지
                />
              </div>

              {/* 텍스트 설명 영역 */}
              <div className="p-8 relative z-20 -mt-10">
                <div className="bg-gray-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg border border-gray-700">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                {/* 글자 크기를 text-lg(큼)로 설정했습니다 */}
                <p className="text-lg text-gray-400 leading-relaxed">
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
