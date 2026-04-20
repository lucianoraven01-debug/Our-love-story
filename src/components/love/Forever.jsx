import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function Forever() {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: 1 + Math.random() * 3,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
      })),
    []
  );

  return (
    <section className="relative py-40 md:py-64 px-6 overflow-hidden">
      {/* Slow gradient */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at 30% 40%, hsl(var(--primary) / 0.15), transparent 50%), radial-gradient(ellipse at 70% 70%, hsl(var(--accent) / 0.15), transparent 50%)',
          animation: 'shimmer 10s ease-in-out infinite',
        }}
      />

      {/* Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {sparkles.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-primary"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              boxShadow: `0 0 ${s.size * 3}px hsl(var(--primary))`,
              animation: `shimmer ${s.duration}s ${s.delay}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="font-hand text-2xl text-primary mb-8"
        >
          and finally —
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display italic text-[clamp(2.5rem,9vw,6rem)] leading-[1.05] text-foreground text-glow"
        >
          Forever,
          <br />
          <span className="text-primary">together.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="my-12 mx-auto h-px w-40 bg-gradient-to-r from-transparent via-primary to-transparent"
        />

        <motion.blockquote
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="font-display italic text-xl md:text-2xl text-foreground/80 font-light max-w-2xl mx-auto leading-relaxed"
        >
         “You didn’t just come into my life—you became the reason I understand what love is supposed to feel like.”
          <br />
        
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 1.2 }}
          className="mt-8 text-xs tracking-[0.3em] uppercase text-muted-foreground"
        >
          — Eben, Your Love
        </motion.p>

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 1.6 }}
          className="mt-28 text-sm text-muted-foreground font-light"
        >
          <p>Made with a whole heart.</p>
          <p className="font-hand text-2xl text-primary mt-2">for you · always</p>
        </motion.footer>
      </div>
    </section>
  );
}