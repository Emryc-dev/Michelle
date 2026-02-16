import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const Message: React.FC = () => {
  const fullText =
    "To my amazing sister Michelle, on this special day, I want you to know how lucky I am to have you in my life. You've been my best friend, my confidante, and my partner in crime since day one. Your kindness, strength, and infectious laughter make the world a much brighter place. Thank you for always being there for me, through all the ups and downs. I am so incredibly proud of the woman you are. Happy Birthday, Michelle! I love you, Sis!";
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showCakeNotification, setShowCakeNotification] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsTyping(true);
        }
      },
      { threshold: 0.45 }
    );

    const el = document.getElementById('typing-message');
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isTyping && displayText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, displayText.length + 1));
      }, 40);
      return () => clearTimeout(timeout);
    }
    if (isTyping && displayText.length === fullText.length) {
      const timer = setTimeout(() => {
        setShowCakeNotification(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isTyping, displayText, fullText.length]);

  return (
    <div className="min-h-[60vh] sm:min-h-[70vh] flex items-center justify-center px-4 py-10 sm:py-16 bg-white relative overflow-x-hidden">
      <AnimatePresence>
        {showCakeNotification && (
          <motion.div
            initial={{ y: -100, x: '-50%', opacity: 0 }}
            animate={{ y: 20, x: '-50%', opacity: 1 }}
            exit={{ y: -100, x: '-50%', opacity: 0 }}
            className="fixed top-0 left-1/2 z-50 w-[92%] sm:w-[90%] max-w-md bg-white border-2 border-pink-200 shadow-2xl rounded-2xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4"
          >
            <div className="bg-pink-100 p-2 rounded-full">
              <span className="text-xl sm:text-2xl">🎂</span>
            </div>
            <p className="text-gray-700 font-medium text-xs sm:text-sm md:text-base">
              Now I&apos;m waiting for the chocolate cake. Be fast hein please 😂🤣
            </p>
            <button
              onClick={() => setShowCakeNotification(false)}
              className="ml-auto text-gray-400 hover:text-pink-500 transition-colors"
              aria-label="Close notification"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full flex justify-center px-1 sm:px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-[#fffafa] border border-pink-100 p-5 sm:p-8 md:p-16 rounded-[1.6rem] sm:rounded-[3rem] shadow-2xl relative w-full max-w-2xl"
        >
          <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 text-pink-200">
            <Heart size={32} className="fill-current sm:w-10 sm:h-10" />
          </div>
          <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 text-pink-200">
            <Heart size={32} className="fill-current sm:w-10 sm:h-10" />
          </div>

          <h3 className="font-serif-fancy text-2xl sm:text-3xl md:text-4xl mb-5 sm:mb-6 text-pink-600 italic font-bold text-center">
            To My Dearest Sister
          </h3>
          <p
            id="typing-message"
            className="text-base sm:text-lg md:text-2xl leading-relaxed text-gray-700 font-serif-fancy italic whitespace-pre-wrap text-center"
          >
            {displayText}
            {displayText.length < fullText.length && (
              <span className="animate-pulse inline-block ml-1 w-2 h-6 md:w-3 md:h-8 bg-pink-400 align-middle"></span>
            )}
          </p>
        </motion.div>
      </div>

      <div className="absolute inset-0 opacity-10 pointer-events-none flex flex-wrap justify-around items-center overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <Heart key={i} size={i % 2 === 0 ? 30 : 56} className="text-pink-400 m-5 sm:m-8" />
        ))}
      </div>
    </div>
  );
};

export default Message;
