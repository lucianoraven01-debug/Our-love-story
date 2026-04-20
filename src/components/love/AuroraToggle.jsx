import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from './ThemeProvider';
import { Moon, Sun } from 'lucide-react';

export default function AuroraToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggle}
      aria-label="Toggle between cinematic night and day themes"
      className="fixed top-6 right-6 md:top-8 md:right-8 z-50 group"
    >
      <div className="relative w-16 h-9 rounded-full border border-border/60 backdrop-blur-xl bg-background/40 overflow-hidden transition-all duration-700 group-hover:border-primary/50 group-hover:shadow-glow">
        {/* Ambient aurora gradient */}
        <div
          className="absolute inset-0 opacity-60 transition-opacity duration-1000"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 20% 50%, hsl(355 76% 56% / 0.3), transparent 60%)'
              : 'radial-gradient(circle at 80% 50%, hsl(35 80% 70% / 0.4), transparent 60%)',
          }}
        />
        <motion.div
          className="absolute top-1 w-7 h-7 rounded-full flex items-center justify-center"
          animate={{
            left: isDark ? 4 : 32,
            backgroundColor: isDark ? 'hsl(355 76% 56%)' : 'hsl(2 47% 47%)',
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          style={{
            boxShadow: isDark
              ? '0 0 20px hsl(355 76% 56% / 0.6)'
              : '0 0 20px hsl(2 47% 47% / 0.4)',
          }}
        >
          {isDark ? (
            <Moon className="w-3.5 h-3.5 text-background" strokeWidth={1.5} />
          ) : (
            <Sun className="w-3.5 h-3.5 text-background" strokeWidth={1.5} />
          )}
        </motion.div>
      </div>
    </button>
  );
}