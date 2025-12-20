import React from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        {/* 제목 섹션 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text-cyan">
            수업 아카이브
          </h2>
          <p className="text-xl text-gray-400">
            J-IVE의 모든 수업 자료와 활동 기록은 노션에서 확인하실 수 있습니다.
          </p>
        </div>

        {/* 노션 이동 버튼 섹션 */}
        <div className="flex justify-center items-center">
          <div className="p-8 rounded-2xl bg-gray-900/50 border border-cyan-500/30 backdrop-blur-sm max-w-2xl w-full text-center hover:border-cyan-500/60 transition-all duration-300">
            <BookOpen className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
            
            <h3 className="text-2xl font-bold text-white mb-4">
              Notion 포트폴리오
            </h3>
            <p className="text-gray-400 mb-8">
              수업 영상, 자료, 분석 데이터 등 다양한 J-IVE 관련 자료가 정리되어 있습니다.
            </p>

            {/* ⭐ 여기에 선생님 노션 주소를 넣으세요! ⭐ */}
            <a
              href="https://luck-bike-94e.notion.site/J-IVE-2cf033dce3ee80fc9603fb9b6022db6b?source=copy_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-400 text-black font-bold text-lg rounded-full hover:bg-white transition-all duration-300 transform hover:scale-105"
            >
              자료 보러 가기 <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Portfolio; // 이 줄이 꼭 있어야 합니다!
