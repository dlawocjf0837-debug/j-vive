import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Play } from 'lucide-react';

interface HeroProps {
  onDemoClick: () => void;
}

export function Hero({ onDemoClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 px-6"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-green-500/5" />
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 neon-text-cyan leading-tight">
            데이터로 디자인하는 <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              스마트 배구 & 스포츠 이벤트
            </span>
          </h1>

          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            AI 팀 빌딩부터 체육대회 대진표, 실시간 점수 기록까지.<br/>
            체육 교사의 모든 업무를 데이터로 혁신합니다.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onDemoClick}
              className="px-8 py-4 bg-transparent border border-cyan-400 text-cyan-400 rounded-full font-bold text-lg hover:bg-cyan-400/10 transition-all duration-300 flex items-center gap-2 group"
            >
              <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
              J-IVE 체험판
            </button>

            {/* ⭐ 구글 폼 주소 넣는 곳 ⭐ */}
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdZ3BrmCN-T2XNe3cAK_mlGRTRtj8WCvFKb9lWUDcW-zMobyw/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent border border-green-400 text-green-400 rounded-full font-bold text-lg hover:bg-green-400/10 transition-all duration-300 flex items-center gap-2"
            >
              <FileText className="w-5 h-5" />
              사용 신청하기
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
