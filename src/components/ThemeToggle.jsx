import React from 'react';
import { motion } from 'motion/react';
import { HiSun, HiMoon } from 'react-icons/hi';
import { useTheme } from '../utils/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="p-2.5 rounded-xl bg-surface border border-border flex items-center justify-center
      hover:shadow-lg hover:border-primary transition-all duration-300 relative overflow-hidden group"
      aria-label="Toggle theme"
    >
      <div className="relative w-5 h-5">
        <motion.div
          animate={{
            y: theme === 'light' ? 0 : -30,
            opacity: theme === 'light' ? 1 : 0
          }}
          transition={{ duration: 0.4, ease: 'backOut' }}
          className="absolute inset-0 flex items-center justify-center text-amber-500"
        >
          <HiSun size={20} />
        </motion.div>
        
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{
            y: theme === 'dark' ? 0 : 30,
            opacity: theme === 'dark' ? 1 : 0
          }}
          transition={{ duration: 0.4, ease: 'backOut' }}
          className="absolute inset-0 flex items-center justify-center text-emerald-400"
        >
          <HiMoon size={20} />
        </motion.div>
      </div>

      {/* Glossy effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.button>
  );
};

export default ThemeToggle;
