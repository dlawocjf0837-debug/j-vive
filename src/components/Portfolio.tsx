import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, Image, Link as LinkIcon } from 'lucide-react';

interface PortfolioItem {
  id: number;
  type: 'video' | 'image' | 'link';
  title: string;
  category: 'all' | 'classes' | 'events' | 'research';
  description: string;
}

const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    type: 'video',
    title: '1학년 배구 수업',
    category: 'classes',
    description: '실시간 스코어 기록 시스템 데모',
  },
  {
    id: 2,
    type: 'image',
    title: '2024년 배구 대회',
    category: 'events',
    description: 'AI 팀 편성 결과 분석',
  },
  {
    id: 3,
    type: 'link',
    title: '배구 데이터 분석 연구',
    category: 'research',
    description: '실력 평가 알고리즘 연구',
  },
  {
    id: 4,
    type: 'video',
    title: '2학년 수업 영상',
    category: 'classes',
    description: '성과 분석 대시보드 사용법',
  },
  {
    id: 5,
    type: 'image',
    title: '학생 포트폴리오 예시',
    category: 'classes',
    description: '개인별 성장 기록',
  },
  {
    id: 6,
    type: 'link',
    title: 'AI 알고리즘 논문',
    category: 'research',
    description: '팀 밸런싱 인공지능 연구',
  },
  {
    id: 7,
    type: 'video',
    title: '겨울방학 캠프',
    category: 'events',
    description: '심화 훈련 기록 및 분석',
  },
  {
    id: 8,
    type: 'image',
    title: '통계 분석 대시보드',
    category: 'research',
    description: '실시간 성과 추적 시스템',
  },
  {
    id: 9,
    type: 'link',
    title: '3학년 수업 평가 결과',
    category: 'classes',
    description: '학기말 최종 평가 분석',
  },
  {
    id: 10,
    type: 'video',
    title: '전국 대회 중계',
    category: 'events',
    description: '실시간 데이터 분석 중계',
  },
];

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showCount, setShowCount] = useState(6);

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Classes', value: 'classes' },
    { label: 'Events', value: 'events' },
    { label: 'Research', value: 'research' },
  ];

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return portfolioData;
    return portfolioData.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const displayed = filtered.slice(0, showCount);
  const hasMore = displayed.length < filtered.length;

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.1 } },
    viewport: { once: true },
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="w-16 h-16 text-cyan-400" />;
      case 'image':
        return <Image className="w-16 h-16 text-green-400" />;
      case 'link':
        return <LinkIcon className="w-16 h-16 text-purple-400" />;
      default:
        return null;
    }
  };

  return (
    <section id="portfolio" className="py-24 px-6 bg-gradient-to-b from-transparent via-green-500/3 to-transparent">
      <div className="container mx-auto max-w-7xl">
        <motion.div {...fadeInUp} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            포트폴리오
          </h2>
          <p className="text-gray-400 text-lg">
            실제 수업 현장의 구현 결과
          </p>
        </motion.div>

        <motion.div
          {...fadeInUp}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => {
                setActiveFilter(filter.value);
                setShowCount(6);
              }}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                activeFilter === filter.value
                  ? 'bg-cyan-500/30 border-2 border-cyan-400 text-cyan-300'
                  : 'bg-zinc-800/50 border-2 border-zinc-700 text-gray-400 hover:border-cyan-400/50'
              }`}
            >
              [{filter.label}]
            </button>
          ))}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {displayed.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              className="relative group overflow-hidden rounded-xl glass-card aspect-video flex items-center justify-center cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-green-500/10 flex items-center justify-center group-hover:from-cyan-500/20 group-hover:to-green-500/20 transition-colors">
                {getIcon(item.type)}
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6">
                <p className="text-white text-lg font-semibold text-center mb-2">
                  {item.title}
                </p>
                <p className="text-gray-300 text-sm text-center">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <button
              onClick={() => setShowCount(showCount + 6)}
              className="px-8 py-4 bg-cyan-500/20 border-2 border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all duration-300 font-semibold text-lg"
            >
              더 보기 ({filtered.length - displayed.length}개 남음)
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
