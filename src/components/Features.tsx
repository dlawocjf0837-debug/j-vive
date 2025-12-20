import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Activity, Trophy, ClipboardCheck, X, ChevronRight } from 'lucide-react';

// 1. 솔루션 데이터 (여기에 내용을 수정하면 됩니다)
const solutions = [
  {
    id: 1,
    icon: <Activity className="w-8 h-8 text-cyan-400" />,
    title: '스마트 배구 수업',
    shortDesc: 'AI 모션 분석 & 태블릿 점수판',
    fullDesc: '복잡한 배구 기록지 대신 태블릿 터치 한 번으로 득점, 공격 성공률을 기록합니다. 수업 후 학생들에게 자신의 경기 영상을 데이터와 함께 제공하세요.',
    image: '/photo1.jpg', // public 폴더에 있는 사진 이름
    tags: ['배구', 'AI 분석', '수업 도구']
  },
  {
    id: 2,
    icon: <Trophy className="w-8 h-8 text-cyan-400" />,
    title: '체육대회 매니저',
    shortDesc: '복잡한 대진표 & 점수 집계 자동화',
    fullDesc: '종이 대진표는 이제 그만! 클릭 한 번으로 토너먼트 대진표를 완성하고, 실시간으로 반별 점수를 집계하여 운동장 전광판에 띄울 수 있습니다.',
    image: '/class_a.jpg', // 체육대회 관련 사진 추천
    tags: ['체육대회', '대진표', '전광판']
  },
  {
    id: 3,
    icon: <Users className="w-8 h-8 text-cyan-400" />,
    title: 'AI 팀 빌딩 솔루션',
    shortDesc: '데이터 기반 공정 팀 편성',
    fullDesc: '학생들의 운동 능력, 신장, 성별 데이터를 분석하여 가장 공정한 팀을 1초 만에 편성합니다. 불만 없는 팀 구성을 경험해보세요.',
    image: '/class_a.jpg',
    tags: ['팀 편성', '학급 운영', '공정성']
  },
  {
    id: 4,
    icon: <ClipboardCheck className="w-8 h-8 text-cyan-400" />,
    title: '학교 스포츠클럽',
    shortDesc: '리그전 운영 & 선수 관리',
    fullDesc: '점심시간 스포츠클럽 리그전 기록부터 선수 개인별 스탯 관리까지. 프로 구단처럼 우리 학교 스포츠클럽을 브랜딩할 수 있습니다.',
    image: '/photo1.jpg',
    tags: ['스포츠클럽', '리그전', '데이터']
  }
];

export function Features() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <section id="features" className="py-20 bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* 제목 섹션 */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            J-IVE <span className="text-cyan-400">솔루션</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl">
            수업부터 체육대회, 스포츠클럽까지.<br/>
            학교 체육의 모든 순간을 데이터로 혁신합니다.
          </p>
        </div>

        {/* ⭐ 가로 스크롤 카드 섹션 (Netflix 스타일) ⭐ */}
        <div className="flex overflow-x-auto pb-8 gap-6 snap-x hide-scrollbar">
          {solutions.map((item) => (
            <motion.div
              key={item.id}
              layoutId={`card-${item.id}`}
              onClick={() => setSelectedId(item.id)}
              className="min-w-[300px] md:min-w-[350px] bg-gray-900 rounded-2xl overflow-hidden cursor-pointer hover:border-cyan-500/50 border border-gray-800 transition-all snap-center group relative"
              whileHover={{ y: -10 }}
            >
              {/* 카드 이미지 */}
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10" />
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-2 rounded-full z-20">
                   <ChevronRight className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              
              {/* 카드 내용 */}
              <div className="p-6 relative z-20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-gray-800 rounded-lg text-cyan-400">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                </div>
                <p className="text-gray-400 text-sm">{item.shortDesc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ⭐ 상세 보기 팝업 (Modal) ⭐ */}
        <AnimatePresence>
          {selectedId && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              {/* 배경 어둡게 처리 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />
              
              {/* 팝업 창 */}
              <motion.div
                layoutId={`card-${selectedId}`}
                className="w-full max-w-2xl bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-700 relative z-10"
              >
                {/* 닫기 버튼 */}
                <button 
                  onClick={() => setSelectedId(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-red-500/80 transition-colors z-30"
                >
                  <X className="w-6 h-6" />
                </button>

                {(() => {
                  const item = solutions.find(s => s.id === selectedId);
                  if (!item) return null;
                  
                  return (
                    <>
                      <div className="h-64 md:h-80 relative">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                      </div>
                      
                      <div className="p-8">
                        <div className="flex items-center gap-4 mb-6">
                           <div className="p-3 bg-gray-800 rounded-xl text-cyan-400 shadow-lg border border-gray-700">
                             {item.icon}
                           </div>
                           <div>
                             <h3 className="text-3xl font-bold text-white">{item.title}</h3>
                             <p className="text-cyan-400 font-medium">{item.shortDesc}</p>
                           </div>
                        </div>

                        <p className="text-gray-300 text-lg leading-relaxed mb-8">
                          {item.fullDesc}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {item.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-gray-800 text-gray-400 rounded-full text-sm border border-gray-700">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
