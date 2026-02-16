import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

const Final: React.FC = () => {
  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.7 },
      colors: ['#ff1493', '#ff69b4', '#da70d6', '#ffb6c1']
    });
  };

  return (
    <div className="min-h-[75vh] md:min-h-screen flex flex-col items-center justify-center bg-gradient-to-t from-pink-100 to-white px-4 sm:px-6 py-10 relative overflow-x-hidden">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', damping: 10, stiffness: 100 }}
        className="text-center space-y-6 sm:space-y-8 w-full max-w-4xl"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="cursor-pointer"
          onClick={triggerConfetti}
        >
          <Heart className="w-16 h-16 sm:w-20 sm:h-20 md:w-48 md:h-48 text-pink-500 mx-auto fill-pink-500 drop-shadow-2xl" />
        </motion.div>

        <h2 className="font-cursive text-[clamp(2.1rem,10vw,6rem)] text-pink-600 leading-tight text-center break-words px-2">
          Happy Birthday, Michelle! ❤️
        </h2>

        <p className="font-serif-fancy text-base sm:text-xl md:text-3xl text-gray-500 italic text-center px-2">
          I Love You, Sis!
        </p>

        <button
          onClick={triggerConfetti}
          className="mt-4 sm:mt-8 text-pink-400 hover:text-pink-600 font-serif-fancy underline underline-offset-8 transition-colors text-base sm:text-lg"
        >
          (Click for more sparkles)
        </button>
      </motion.div>

      <footer className="absolute bottom-6 sm:bottom-8 text-gray-400 font-serif-fancy italic text-xs sm:text-sm px-4 text-center">
        Best Sister Ever
      </footer>
    </div>
  );
};

export default Final;
