import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Github,
  Youtube,
  Copy,
  ExternalLink,
  X,
} from 'lucide-react';

interface ContactInfo {
  id: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  type: 'email' | 'link';
}

const contactInfos: ContactInfo[] = [
  {
    id: 'email',
    icon: <Mail className="w-7 h-7" />,
    label: '이메일',
    value: 'dlawocjf0837@sen.go.kr',
    href: 'mailto:dlawocjf0837@sen.go.kr',
    type: 'email',
  },
  {
    id: 'github',
    icon: <Github className="w-7 h-7" />,
    label: 'GitHub',
    value: 'github.com/jive-ai',
    href: 'https://github.com',
    type: 'link',
  },
  {
    id: 'youtube',
    icon: <Youtube className="w-7 h-7" />,
    label: 'YouTube',
    value: '@J-IVE PE Coach',
    href: 'https://youtube.com',
    type: 'link',
  },
];

function ContactPopover({
  contact,
  isOpen,
  onClose,
}: {
  contact: ContactInfo;
  isOpen: boolean;
  onClose: () => void;
}) {
  const handleCopy = () => {
    navigator.clipboard.writeText(contact.value);
  };

  const handleOpen = () => {
    window.open(contact.href, '_blank');
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -10 }}
      transition={{ duration: 0.2 }}
      className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 z-40"
    >
      <div className="glass-card p-4 rounded-lg whitespace-nowrap">
        <p className="text-gray-200 text-sm font-medium mb-4">{contact.value}</p>
        <div className="flex gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-2 bg-zinc-700 hover:bg-zinc-600 text-gray-200 rounded transition-colors text-sm font-medium"
          >
            <Copy className="w-4 h-4" />
            주소 복사
          </button>
          <button
            onClick={handleOpen}
            className="flex items-center gap-2 px-3 py-2 bg-zinc-700 hover:bg-zinc-600 text-gray-200 rounded transition-colors text-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            바로 이동
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Footer() {
  const [openPopover, setOpenPopover] = useState<string | null>(null);

  return (
    <footer id="contact" className="py-16 px-6 border-t border-cyan-500/20">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold neon-text-cyan mb-2">J-IVE</h3>
            <p className="text-gray-400 text-lg mb-3">
              기술로 체육 교육을 혁신합니다
            </p>
            <p className="text-gray-500 text-sm">
              Developer: 임재철 (Jaecheol Im)
            </p>
          </div>

          <div className="flex gap-8">
            {contactInfos.map((contact) => (
              <div key={contact.id} className="relative">
                <button
                  onClick={() =>
                    setOpenPopover(openPopover === contact.id ? null : contact.id)
                  }
                  className="text-gray-400 hover:text-cyan-400 transition-colors relative group"
                >
                  {contact.icon}
                  <span className="absolute -inset-2" />
                </button>
                <AnimatePresence>
                  {openPopover === contact.id && (
                    <ContactPopover
                      contact={contact}
                      isOpen={true}
                      onClose={() => setOpenPopover(null)}
                    />
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center pt-8 border-t border-gray-800">
          <p className="text-gray-500 text-sm">
            주소: 대한민국 경기도 | 연락처: 02-xxx-xxxx
          </p>
        </div>
      </div>
    </footer>
  );
}
