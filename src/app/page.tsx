"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Stars } from "lucide-react";

const compliments = [
  "Мамо, ти мій найсвітліший промінець! ☀️",
  "Твоя усмішка робить мій день кращим. 😊",
  "Дякую за твою безмежну любов і підтримку. ❤️",
  "Ти - найкраща мама в усьому світі! 🌍",
  "Твоя мудрість завжди мене рятує. 🦉",
  "Залишайся такою ж молодою, красивою і щасливою! 🌸",
  "Ти - мій найголовніший приклад у житті. ✨",
  "Зі святом весни, моя рідна! 🌷"
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const triggerConfetti = () => {
    // Detect mobile by checking window width and lower count
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    confetti({
      particleCount: isMobile ? 40 : 80,
      spread: isMobile ? 50 : 70,
      origin: { y: 0.6 },
      colors: ['#ff9a9e', '#fecfef', '#ffb199', '#ff0844']
    });
  };

  const handleNext = () => {
    if (currentIndex === compliments.length - 1) {
      triggerConfetti();
      setCurrentIndex(0);
    } else {
      setCurrentIndex((prev) => prev + 1);
      if (currentIndex % 3 === 2) {
          triggerConfetti();
      }
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 overflow-hidden cursor-pointer" onClick={handleNext}>
      {/* Animated Shapes Background */}
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      <div className="shape shape-3"></div>

      {/* Main Container */}
      <div className="z-10 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass-card rounded-3xl p-8 sm:p-10 text-center shadow-2xl flex flex-col items-center min-h-[400px] justify-between cursor-pointer group"
          onClick={handleNext}
        >
          {/* Header */}
          <div className="flex flex-col items-center gap-3">
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }} 
              transition={{ repeat: Infinity, duration: 2 }}
              className="bg-white/50 p-3 rounded-full shadow-sm text-pink-500"
            >
              <Heart className="w-8 h-8 fill-pink-500" />
            </motion.div>
            <h1 className="text-3xl sm:text-4xl font-bold text-pink-800 font-[family-name:var(--font-cursive)]">
              Для найкращої мами!
            </h1>
          </div>

          {/* Compliment Body */}
          <div className="flex-1 flex items-center justify-center w-full py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                // Removed blur filter which is very heavy on mobile GPUs
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="w-full transform-gpu"
              >
                <p className="text-xl sm:text-2xl font-medium text-gray-800 leading-relaxed drop-shadow-sm font-[family-name:var(--font-sans)]">
                  {compliments[currentIndex]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer Navigation helper */}
          <div className="w-full flex justify-center mt-2 mb-6">
            <motion.div 
               className="flex items-center gap-2 text-pink-600/70 text-sm font-medium bg-white/30 px-4 py-2 rounded-full group-hover:bg-white/50 transition-colors"
            >
              <Stars className="w-4 h-4" />
              <span>Натисни для наступного</span>
            </motion.div>
          </div>
          
          {/* Progress indicators */}
          <div className="flex gap-2 mt-auto">
            {compliments.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentIndex ? "w-6 bg-pink-500" : "w-2 bg-pink-300/50"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
