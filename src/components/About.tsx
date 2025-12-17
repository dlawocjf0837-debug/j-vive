import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

export function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-transparent via-cyan-500/3 to-transparent">
      <motion.div
        {...fadeInUp}
        className="container mx-auto max-w-4xl text-center"
      >
        <div className="glass-card p-12 md:p-16 rounded-2xl">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center"
          >
            <Activity className="w-12 h-12 text-black" />
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            개발자 소개
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg">
            현직 체육 교사가 직접 개발했습니다. 수업 현장의 목소리를 담아, 선생님들의 업무는 줄이고 학생들의 참여는 높입니다.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
