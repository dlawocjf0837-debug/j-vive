import React from 'react';
import { User, GraduationCap, Award, BookOpen, Globe, Mic } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-gray-900/50 rounded-3xl p-8 border border-gray-800 backdrop-blur-sm">
          
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-2">👨‍🏫 개발자 소개</h2>
            <p className="text-cyan-400 font-semibold">"현장 교사가 만들면 다릅니다"</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* 왼쪽: 프로필 사진 영역 */}
            <div className="flex justify-center sticky top-10">
              <div className="w-48 h-48 bg-gray-800 rounded-full flex items-center justify-center border-4 border-cyan-500/30 overflow-hidden shadow-2xl">
                 {/* ⭐ 사진 파일명: photo1.jpg (다르면 수정하세요) ⭐ */}
                 <img 
                   src="/photo1.jpg" 
                   alt="임재철 선생님" 
                   className="w-full h-full object-cover" 
                 />
              </div>
            </div>

            {/* 오른쪽: 상세 이력 (스크롤 압박 주의! 🔥) */}
            <div className="space-y-6 text-gray-300">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">임재철 (JCT) 선생님</h3>
                <p className="text-sm text-gray-500">체육교육 전문가 / 에듀테크 개발자</p>
              </div>

              <ul className="space-y-3">
                {/* 1. 학력 & 경력 */}
                <li className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-cyan-400 mt-1" />
                  <span>현) 한국교원대학교 교육대학원 재학 (AI 융합교육 전공)</span>
                </li>
                <li className="flex items-start gap-3">
                  <User className="w-5 h-5 text-cyan-400 mt-1" />
                  <span>현) 중원중학교 체육교사 (경력 3년차, 2021~)</span>
                </li>
                <li className="flex items-start gap-3">
                  <User className="w-5 h-5 text-cyan-400 mt-1" />
                  <span>현) 2025년 AI 선도교사단</span>
                </li>

                {/* 2. 주요 활동 & 부스 운영 */}
                <li className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-cyan-400 mt-1" />
                  <span>2025 북부 에듀테크 박람회 부스 운영</span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-cyan-400 mt-1" />
                  <span>2025 국제 교류 수업 진행 (인도네시아)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-cyan-400 mt-1" />
                  <span>2025 AI 에듀테크 선도교사단 성과전시</span>
                </li>
                <li className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-cyan-400 mt-1" />
                  <span>2025 1권역 수업평가나눔단 한마당 부스 운영</span>
                </li>

                {/* 3. 연구 & 발표 */}
                <li className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-cyan-400 mt-1" />
                  <span>2025 수업스토리 공모전 & 국제 공동수업 영상 전시</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mic className="w-5 h-5 text-cyan-400 mt-1" />
                  <span>2025 융합체육연구회 동계 세미나 사례 발표</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
