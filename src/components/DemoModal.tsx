import { motion } from 'framer-motion';
import { Zap, X } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartDemo: () => void;
}

export function DemoModal({ isOpen, onClose, onStartDemo }: DemoModalProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-12 rounded-2xl max-w-2xl w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center">
            <Zap className="w-10 h-10 text-black" />
          </div>
          <h3 className="text-3xl font-bold mb-4 text-white">
            J-IVE 데모 버전
          </h3>
          <p className="text-gray-300 mb-8 leading-relaxed text-lg">
            J-IVE의 주요 기능을 직접 체험해볼 수 있습니다. AI 팀 편성, 실시간 스코어 기록, 데이터 분석 대시보드 등 모든 핵심 기능을 확인해보세요.
          </p>
          <div className="bg-black/50 border border-cyan-500/30 rounded-lg p-6 mb-10">
            <p className="text-cyan-400 font-semibold mb-2 text-base">
              ⚡ 제한된 데모 버전
            </p>
            <p className="text-gray-400 text-sm">
              보안상 이유로 저장 기능과 데이터베이스 작업은 비활성화되어 있습니다. 전체 기능을 사용하려면 사용 신청을 해주세요.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onStartDemo}
              className="px-8 py-3 bg-cyan-500/20 border-2 border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all duration-300 font-semibold text-lg neon-button-cyan"
            >
              체험 시작하기
            </button>
            <button
              onClick={onClose}
              className="px-8 py-3 bg-zinc-800 border-2 border-zinc-700 text-gray-300 rounded-lg hover:border-zinc-600 transition-all duration-300 font-semibold text-lg"
            >
              닫기
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
