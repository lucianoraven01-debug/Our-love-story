import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import FloatingHearts from './FloatingHearts';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Parallax depth background */}
      <motion.div
        className="absolute inset-0 scale-110"
        animate={{ x: mouse.x * -15, y: mouse.y * -10 }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        <img
          src="src/components/675936997_26838772125755349_2234251751684650949_n.jpg"
          alt="Cinematic silhouette of a couple at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/70 dark:bg-background/75 transition-colors duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />
      </motion.div>

      <FloatingHearts count={18} />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="font-hand text-2xl md:text-3xl text-primary mb-6 tracking-wide"
        >
          a manuscript of us
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-display italic text-[clamp(3.5rem,12vw,9rem)] leading-[0.95] text-foreground text-glow breathe"
        >
          Raven & Kimberle
          <br />
          <span className="text-primary not-italic font-light">Love Story</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="my-10 mx-auto h-px w-32 bg-gradient-to-r from-transparent via-primary to-transparent"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.4 }}
          className="text-base md:text-lg tracking-[0.3em] uppercase text-muted-foreground font-light"
        >
          Two hearts · One journey
        </motion.p>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs tracking-[0.25em] uppercase">Begin</span>
          <ChevronDown className="w-4 h-4" strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
}