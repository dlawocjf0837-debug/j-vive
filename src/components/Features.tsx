import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Activity, Trophy, ClipboardCheck, X, ChevronLeft, ChevronRight } from 'lucide-react';

// 1. 솔루션 데이터 (이미지를 배열 [] 형태로 넣습니다)
const solutions = [
  {
    id: 1,
    icon: <Activity className="w-8 h-8 text-cyan-400" />,
    title: '스마트 배구 수업',
    shortDesc: 'AI 모션 분석 & 태블릿 점수판',
    fullDesc: '복잡한 배구 기록지 대신 태블릿 터치 한 번으로 득점, 공격 성공률을 기록합니다. 수업 후 학생들에게 자신의 경기 영상을 데이터와 함께 제공하세요. 학생들은 자신의 폼을 AI로 분석받고 더 빠르게 성장할 수 있습니다.',
    // 사진 여러 장을 넣어 갤러리 테스트
    images: ['/photo1.jpg', '/class_a.jpg', '/photo1.jpg'], 
    tags: ['배구', 'AI 분석', '수업 도구']
  },
  {
    id: 2,
    icon: <Trophy className="w-8 h-8 text-cyan-400" />,
    title: '체육대회 매니저',
    shortDesc: '복잡한 대진표 & 점수 집계 자동화',
    fullDesc: '종이 대진표는 이제 그만! 클릭 한 번으로 토너먼트 대진표를 완성하고, 실시간으로 반별 점수를 집계하여 운동장 전광판에 띄울 수 있습니다. 학부모님들도 실시간으로 점수를 확인할 수 있습니다.',
    images: ['/class_a.jpg', '/photo1.jpg'],
    tags: ['체육대회', '대진표', '전광판']
  },
  {
    id: 3,
    icon: <Users className="w-8 h-8 text-cyan-400" />,
    title: 'AI 팀 빌딩 솔루션',
    shortDesc: '데이터 기반 공정 팀 편성',
    fullDesc: '학생들의 운동 능력, 신장, 성별 데이터를 분석하여 가장 공정한 팀을 1초 만에 편성합니다. "쌤, 팀이 불공평해요!"라는 불만이 사라지고 수업 분위기가 확 달라집니다.',
    images: ['/class_a.jpg', '/photo1.jpg', '/class_a.jpg'],
    tags: ['팀 편성', '학급 운영', '공정성']
  },
  {
    id: 4,
    icon: <ClipboardCheck className="w-8 h-8 text-cyan-400" />,
    title: '학교 스포츠클럽',
    shortDesc: '리그전 운영 & 선수 관리',
    fullDesc: '점심시간 스포츠클럽 리그전 기록부터 선수 개인별 스탯 관리까지. 우리 학교만의 리그 홈페이지를 만들어 프로 구단처럼 운영해보세요. 학생들의 참여도가 폭발적으로 증가합니다.',
    images: ['/photo1.jpg', '/class_a.jpg'],
    tags: ['스포츠클럽', '리그전', '데이터']
  }
];

export function Features() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // 모달이 열릴 때마다 이미지 순서를 0번으로 초기화
  useEffect(() => {
    if (selectedId) setCurrentImageIndex(0);
  }, [selectedId]);

  // 현재 선택된 솔루션 데이터 찾기
  const selectedItem = solutions.find((s) => s.id === selectedId);

  // 이미지 넘기기 함수
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation(); // 버튼 눌렀을 때 팝업 닫힘 방지
    if (selectedItem) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedItem.images.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItem) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedItem.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <section id="features" className="py-20 bg-black overflow-hidden relative">
      {/* 스크롤바 숨김용 스타일 */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="container mx-auto px-6">
        
        {/* 1. 제목 섹션 (중앙 정렬 완료) */}
        <div className="text-center mb-16 mx-auto max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            J-IVE <span className="text-cyan-400">솔루션</span>
          </h2>
          <p className="text-xl text-gray-400">
            수업부터 체육대회, 스포츠클럽까지.<br/>
            학교 체육의 모든 순간을 데이터로 혁신합니다.
          </p>
        </div>

        {/* 2. 가로 스크롤 카드 섹션 */}
        <div className="flex overflow-x-auto pb-8 gap-6 snap-x hide-scrollbar px-4 md:justify-center">
          {solutions.map((item) => (
            <motion.div
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className="min-w-[300px] md:min-w-[350px] bg-gray-900 rounded-2xl overflow-hidden cursor-pointer border border-gray-800 relative group snap-center"
              whileHover={{ y: -5, borderColor: 'rgba(34, 211, 238, 0.5)' }} // 호버 시 위로 살짝 + 테두리 색 변경
              transition={{ duration: 0.2 }}
            >
              {/* 카드 이미지 */}
              <div className="h-48 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10" />
                <img 
                  src={item.images[0]} // 첫 번째 사진만 썸네일로 사용
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                />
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

        {/* 3. 상세 보기 팝업 (갤러리 포함) */}
        <AnimatePresence>
          {selectedId && selectedItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              
              {/* 배경 (클릭 시 닫힘) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />
              
              {/* 팝업 창 본문 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }} // 부드러운 페이드인 + 올라오기
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}    // 부드러운 페이드아웃 + 내려가기 (버벅임 해결)
                transition={{ duration: 0.3 }}
                className="w-full max-w-3xl bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-700 relative z-10 max-h-[90vh] flex flex-col"
              >
                {/* 닫기 버튼 */}
                <button 
                  onClick={() => setSelectedId(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-red-500/80 transition-colors z-30"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* ⭐ 이미지 갤러리 섹션 ⭐ */}
                <div className="h-64 md:h-96 relative flex-shrink-0 bg-black">
                  <img 
                    src={selectedItem.images[currentImageIndex]} 
                    alt="Gallery" 
                    className="w-full h-full object-contain"
                  />
                  
                  {/* 왼쪽 화살표 */}
                  <button 
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-cyan-500 transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  {/* 오른쪽 화살표 */}
                  <button 
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-cyan-500 transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  {/* 페이지 표시 점 (Dots) */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {selectedItem.images.map((_, idx) => (
                      <div 
                        key={idx}
                        className={`w-2 h-2 rounded-full transition-all ${
                          idx === currentImageIndex ? 'bg-cyan-400 w-4' : 'bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                
                {/* 텍스트 내용 섹션 (스크롤 가능, 스크롤바 숨김) */}
                <div className="p-8 overflow-y-auto hide-scrollbar">
                  <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-gray-800 rounded-xl text-cyan-400 shadow-lg border border-gray-700">
                        {selectedItem.icon}
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white">{selectedItem.title}</h3>
                        <p className="text-cyan-400 font-medium">{selectedItem.shortDesc}</p>
                      </div>
                  </div>

                  <p className="text-gray-300 text-lg leading-relaxed mb-8">
                    {selectedItem.fullDesc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {selectedItem.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-gray-800 text-gray-400 rounded-full text-sm border border-gray-700">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
