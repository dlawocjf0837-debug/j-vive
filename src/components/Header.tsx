import { motion } from 'framer-motion';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-cyan-500/20">
      <nav className="container mx-auto px-6 py-5 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-bold neon-text-cyan"
        >
          J-IVE
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex gap-10"
        >
        {/* Home 버튼 */}
              <a href="#home" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 font-medium">
                Home
              </a>

              {/* Features 버튼 */}
              <a href="#features" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 font-medium">
                Features
              </a>

              {/* ⭐ Portfolio 버튼 (여기만 노션 주소 넣기!) ⭐ */}
              <a 
                href="https://luck-bike-94e.notion.site/J-IVE-2cf033dce3ee80fc9603fb9b6022db6b?source=copy_link" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 font-medium"
              >
                Portfolio
              </a>

              {/* Contact 버튼 */}
              <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 font-medium">
                Contact
              </a>
        </motion.div>
      </nav>
    </header>
  );
}
