import React, { useRef, useState } from 'react';
import { Heart, Volume2, VolumeX, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Message from './components/Message';
import Final from './components/Final';
import FloatingHearts from './components/FloatingHearts';
import confetti from 'canvas-confetti';

const App: React.FC = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startJourney = () => {
    setHasStarted(true);
    if (audioRef.current) {
      audioRef.current.play().catch((e) => console.log('Autoplay blocked or audio failed', e));
    }
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ffb6c1', '#ffd700', '#da70d6']
    });
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
    }
  };

  return (
    <div className="relative min-h-screen max-w-full overflow-x-hidden bg-[#fff5f7] text-gray-800">
      <audio ref={audioRef} loop src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" />

      <AnimatePresence>
        {!hasStarted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100 px-4"
          >
            <div className="text-center p-5 sm:p-8 space-y-5 max-w-lg w-full">
              <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                <Heart className="w-20 h-20 sm:w-24 sm:h-24 text-pink-500 mx-auto fill-pink-500" />
              </motion.div>
              <h1 className="font-cursive text-[clamp(2.2rem,10vw,5.5rem)] leading-tight text-pink-600">Happy Birthday</h1>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 font-serif-fancy italic">
                A special surprise for my wonderful sister...
              </p>
              <button
                onClick={startJourney}
                className="px-8 sm:px-10 py-3 sm:py-4 bg-pink-500 text-white rounded-full text-base sm:text-xl font-medium shadow-lg hover:bg-pink-600 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto"
              >
                Open <Heart className="w-5 h-5 fill-current" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative max-w-full overflow-x-hidden">
            <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40">
              <button
                onClick={toggleMute}
                className="p-2.5 sm:p-3 bg-white/80 backdrop-blur-md rounded-full shadow-md text-pink-600 hover:bg-white transition-all"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-5 h-5 sm:w-6 sm:h-6" /> : <Volume2 className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>

            <FloatingHearts />

            <section id="hero">
              <Hero />
            </section>

            <section id="gallery">
              <Gallery />
            </section>

            <section id="message">
              <Message />
            </section>

            <section id="final">
              <Final />
            </section>

            <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 pointer-events-none opacity-50">
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                <ChevronDown className="w-7 h-7 sm:w-8 sm:h-8 text-pink-400" />
              </motion.div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
