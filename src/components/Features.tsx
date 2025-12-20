import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Activity, Trophy, ClipboardCheck, X, ChevronLeft, ChevronRight, Construction } from 'lucide-react';

// 1. 솔루션 데이터
const solutions = [
  {
    id: 1,
    icon: <Activity className="w-10 h-10 text-cyan-400" />,
    title: '스마트 배구 수업',
    shortDesc: 'AI 모션 분석 & 태블릿 점수판',
    fullDesc: '복잡한 배구 기록지 대신 태블릿 터치 한 번으로 득점, 공격 성공률을 기록합니다. 수업 후 학생들에게 자신의 경기 영상을 데이터와 함께 제공하세요. 학생들은 자신의 폼을 AI로 분석받고 더 빠르게 성장할 수 있습니다.',
    // ⭐ [수정] 1번 카드에 들어갈 사진들 (파일명 계속 추가 가능)
    images: ['/v1.jpg', '/v2.jpg', '/v3.jpg', '/v4.jpg', '/v5.jpg', '/v6.jpg'],
    tags: ['배구', 'AI 분석', '수업 도구']
  },
  {
    id: 2,
    icon: <Trophy className="w-10 h-10 text-cyan-400" />,
    title: '체육대회 매니저',
    shortDesc: '복잡한 대진표 & 점수 집계 자동화',
    fullDesc: '종이 대진표는 이제 그만! 클릭 한 번으로 토너먼트 대진표를 완성하고, 실시간으로 반별 점수를 집계하여 운동장 전광판에 띄울 수 있습니다. 학부모님들도 실시간으로 점수를 확인할 수 있습니다.',
    // ⭐ [수정] 2번 카드에 들어갈 사진들
    images: ['/s1.png', '/s2.png', '/s3.png', '/s4.png', '/s5.png', '/s6.png', '/s7.png'],
    tags: ['체육대회', '대진표', '전광판']
  },
  {
    id: 3,
    icon: <ClipboardCheck className="w-10 h-10 text-yellow-400" />, // 준비중이라 노란색 아이콘
    title: '학교 스포츠클럽 배구',
    shortDesc: '🚧 프로그램 개발 중',
    fullDesc: '현재 학교 스포츠클럽 활성화를 위한 전용 배구 프로그램을 열심히 개발하고 있습니다! 리그전 관리부터 선수 기록 관리까지, 더 완벽한 모습으로 찾아뵙겠습니다. 조금만 기다려주세요!',
    // ⭐ [수정] 귀여운 준비중 이미지 (preparing.jpg 업로드 필수!)
    images: ['/preparing.jpg'], 
    tags: ['개발중', 'Comming Soon', '스포츠클럽']
  },
  {
    id: 4,
    icon: <Users className="w-10 h-10 text-yellow-400" />,
    title: '🚧 서비스 기획 중',
    shortDesc: '🚧 서비스 기획 중',
    fullDesc: '또, 새로운 종목의 프로그램을 기획 중입니다. 선생님들의 체육 수업을 도울 재미있는 기능을 기획 중이니 기대해 주세요!',
    // ⭐ [수정] 귀여운 준비중 이미지
    images: ['/preparing.jpg'],
    tags: ['기획 중', '업데이트 예정']
  }
];

export function Features() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // ⭐ [최적화] 이미지 미리 로딩하기 (Preload)
  useEffect(() => {
    solutions.forEach((solution) => {
      solution.images.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    });
  }, []);
  
  useEffect(() => {
    if (selectedId) setCurrentImageIndex(0);
  }, [selectedId]);

  const selectedItem = solutions.find((s) => s.id === selectedId);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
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
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="container mx-auto px-6">
        
        {/* 제목 섹션 */}
        <div className="text-center mb-16 mx-auto max-w-4xl">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            J-IVE <span className="text-cyan-400">솔루션</span>
          </h2>
          <p className="text-2xl text-gray-400 leading-relaxed">
            수업부터 체육대회, 스포츠클럽까지.<br/>
            학교 체육의 모든 순간을 데이터로 혁신합니다.
          </p>
        </div>

       {/* 가로 스크롤 카드 섹션 */}
        <div className="flex overflow-x-auto pb-12 gap-8 snap-x hide-scrollbar -mx-[50vw] px-[50vw] w-[200vw] relative left-1/2 -translate-x-1/2">
          
          {/* 1. [왼쪽 경호원] 시작 부분 공간 확보 (필수!) */}
          <div className="w-16 shrink-0" />

          {solutions.map((item, index) => (
            <motion.div
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              /* 2. last:mr-8이나 ml-6 같은 거 다 지우고 깔끔하게! */
              className={`min-w-[320px] md:min-w-[380px] bg-gray-900 rounded-3xl overflow-hidden cursor-pointer border relative group snap-center ${
                item.tags.includes('개발중') || item.tags.includes('준비중') 
                  ? 'border-yellow-500/30 hover:border-yellow-400' 
                  : 'border-gray-800 hover:border-cyan-500/50'
              }`}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="h-56 overflow-hidden relative">
                 <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10" />
                 <img 
                   src={item.images[0]} 
                   alt={item.title} 
                   className={`w-full h-full object-cover transform transition-transform duration-500 ${
                      item.tags.includes('개발중') ? '' : 'group-hover:scale-105'
                   }`}
                   onError={(e) => {
                     e.currentTarget.style.display = 'none';
                     e.currentTarget.parentElement.style.backgroundColor = '#1f2937';
                   }}
                 />
                 
                 {(item.tags.includes('개발중') || item.tags.includes('준비중')) && (
                   <div className="absolute top-4 right-4 bg-yellow-400 text-black font-bold px-3 py-1 rounded-full text-sm z-20 flex items-center gap-1 shadow-lg">
                     <Construction className="w-4 h-4" />
                     준비중
                   </div>
                 )}
              </div>
              
              <div className="p-8 relative z-20">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-xl ${
                    item.tags.includes('개발중') ? 'bg-yellow-400/10 text-yellow-400' : 'bg-gray-800 text-cyan-400'
                  }`}>
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                </div>
                <p className="text-gray-400 text-base">{item.shortDesc}</p>
              </div>
            </motion.div>
          ))}

          {/* 3. [오른쪽 경호원] 끝 부분 공간 확보 (필수!) */}
          <div className="w-16 shrink-0" />

        </div>

        {/* 팝업 (갤러리 포함) */}
        <AnimatePresence>
          {selectedId && selectedItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-4xl bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-700 relative z-10 max-h-[90vh] flex flex-col"
              >
                <button 
                  onClick={() => setSelectedId(null)}
                  className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-red-500/80 transition-colors z-30"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* 갤러리 섹션 */}
                <div className="h-64 md:h-[450px] relative flex-shrink-0 bg-black">
                  <img 
                    src={selectedItem.images[currentImageIndex]} 
                    alt="Gallery" 
                    className="w-full h-full object-contain"
                  />
                  
                  {/* 사진이 2장 이상일 때만 화살표 보이기 */}
                  {selectedItem.images.length > 1 && (
                    <>
                      <button 
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-cyan-500 transition-colors"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button 
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-cyan-500 transition-colors"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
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
                    </>
                  )}
                </div>
                
                <div className="p-8 overflow-y-auto hide-scrollbar">
                  <div className="flex items-center gap-4 mb-6">
                      <div className={`p-3 rounded-xl shadow-lg border border-gray-700 ${
                        selectedItem.tags.includes('개발중') ? 'bg-yellow-400/10 text-yellow-400' : 'bg-gray-800 text-cyan-400'
                      }`}>
                        {selectedItem.icon}
                      </div>
                      <div>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{selectedItem.title}</h3>
                        <p className={`text-xl font-medium ${
                          selectedItem.tags.includes('개발중') ? 'text-yellow-400' : 'text-cyan-400'
                        }`}>{selectedItem.shortDesc}</p>
                      </div>
                  </div>

                  <p className="text-gray-300 text-xl leading-loose mb-8 whitespace-pre-line break-keep">
                    {selectedItem.fullDesc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {selectedItem.tags.map(tag => (
                      <span key={tag} className="px-4 py-1.5 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-700">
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
