import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <div className="min-h-[60vh] sm:min-h-[70vh] md:min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-pink-50 via-[#fff5f7] to-white py-10 sm:py-12">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="z-10 px-4 sm:px-6 w-full max-w-4xl text-center"
      >
        <h1 className="font-cursive text-[clamp(2.2rem,11vw,7rem)] leading-tight text-pink-600 mb-3 sm:mb-4 drop-shadow-sm break-words">
          Happy Birthday, Michelle ❤️
        </h1>
        <p className="font-serif-fancy text-sm sm:text-base md:text-lg lg:text-2xl text-gray-500 italic max-w-2xl mx-auto leading-relaxed px-1">
          To my incredible sister, <br />
          who give me money and will continue 🙏.
        </p>
      </motion.div>

      <div className="absolute top-1/4 -left-12 w-52 h-52 sm:w-64 sm:h-64 bg-pink-100/40 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-12 w-64 h-64 sm:w-80 sm:h-80 bg-purple-100/40 rounded-full blur-3xl" />
    </div>
  );
};

export default Hero;
