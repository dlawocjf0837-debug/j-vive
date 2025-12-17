import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { About } from './components/About';
import { Portfolio } from './components/Portfolio';
import { DemoModal } from './components/DemoModal';
import { Footer } from './components/Footer';

function App() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isDemoStarted, setIsDemoStarted] = useState(false);

  const handleStartDemo = () => {
    setIsDemoStarted(true);
    setTimeout(() => {
      alert(
        '체험판이 준비되었습니다! 곧 대시보드로 이동합니다.\n\n보안상 저장 기능은 비활성화되어 있습니다.'
      );
      setIsDemoStarted(false);
      setIsDemoOpen(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 overflow-x-hidden">
      <Header />

      <Hero onDemoClick={() => setIsDemoOpen(true)} />

      <About />

      <Features />

      <Portfolio />

      <DemoModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        onStartDemo={handleStartDemo}
      />

      <Footer />
    </div>
  );
}

export default App;
