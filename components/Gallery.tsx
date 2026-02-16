import React from 'react';
import { motion } from 'framer-motion';

const images = [
  { url: '/images/IMG-20260215-WA0079.jpg', caption: 'Growing Up Together' },
  { url: '/images/IMG-20260215-WA0080.jpg', caption: 'Your Amazing Energy' },
  { url: '/images/IMG-20260216-WA0022.jpg', caption: 'Forever My Best Friend' }
];

const Gallery: React.FC = () => {
  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 sm:mb-16"
      >
        <h2 className="font-serif-fancy text-[clamp(2rem,8vw,3.2rem)] text-gray-800 mb-4">
          Michelle&apos;s Highlights
        </h2>
        <div className="w-24 h-1 bg-pink-300 mx-auto rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 justify-items-center">
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.8 }}
            className="group relative overflow-hidden rounded-2xl shadow-xl bg-white aspect-[4/5] w-full max-w-[380px] mx-auto"
          >
            <img
              src={img.url}
              alt={img.caption}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 block mx-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4 sm:p-6">
              <p className="text-white font-serif-fancy italic text-base sm:text-lg text-center w-full">
                {img.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
