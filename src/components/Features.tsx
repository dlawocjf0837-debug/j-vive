import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, BarChart3, Target, X } from 'lucide-react';

const features = [
  {
    icon: <Users className="w-10 h-10" />,
    titleKo: 'AI 팀 빌딩',
    desc: '실력 기반 자동 균형 편성',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: <TrendingUp className="w-10 h-10" />,
    titleKo: '실시간 점수 기록',
    desc: '득점, 공격 성공률 즉시 확인',
    color: 'from-green-500 to-cyan-500',
  },
  {
    icon: <BarChart3 className="w-10 h-10" />,
    titleKo: '데이터 시각화',
    desc: '직관적인 차트와 대시보드',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: <Target className="w-10 h-10" />,
    titleKo: '학생 관리 및 피드백',
    desc: '개인별 포트폴리오 자동 생성',
    color: 'from-yellow-500 to-orange-500',
  },
];

export function Features() {
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.2 } },
    viewport: { once: true },
  };

  return (
    <>
      <section id="features" className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              주요 기능
            </h2>
            <p className="text-gray-400 text-lg">
              체육 교사를 위해 설계된 강력한 도구
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {features.map((feature, index) => (
              <motion.button
                key={index}
                variants={fadeInUp}
                onClick={() => setSelectedFeature(index)}
                className="glass-card p-10 rounded-xl hover:scale-105 transition-transform duration-300 group text-left"
              >
                <div className="text-cyan-400 mb-6 group-hover:text-green-400 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {feature.titleKo}
                </h3>
                <p className="text-gray-400 text-lg">{feature.desc}</p>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {selectedFeature !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setSelectedFeature(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl max-w-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={() => setSelectedFeature(null)}
                className="absolute top-4 right-4 z-10 p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              <div
                className={`h-64 bg-gradient-to-br ${features[selectedFeature].color} opacity-80 flex items-center justify-center`}
              >
                <div className="text-white/20">
                  {features[selectedFeature].icon}
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-3xl font-bold mb-4 text-white">
                  {features[selectedFeature].titleKo}
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {features[selectedFeature].desc}
                </p>
                <p className="text-gray-400">
                  {features[selectedFeature].titleKo} 기능은 체육 교사들의 실무에서 요구하는 핵심 기능으로 설계되었습니다. 학생들의 실력을 데이터 기반으로 파악하고, 효율적인 팀 편성과 피드백을 통해 수업의 질을 높입니다.
                </p>
                <button
                  onClick={() => setSelectedFeature(null)}
                  className="mt-8 px-6 py-3 bg-cyan-500/20 border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all duration-300 font-semibold"
                >
                  닫기
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
