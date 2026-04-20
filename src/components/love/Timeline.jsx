import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const milestones = [
  { date: 'Spring · Year One', title: 'The First Hello', text: 'Where our story quietly began.' },
  { date: 'Summer · Year One', title: 'Our First Adventure', text: 'A road with no map, and no need for one.' },
  { date: 'Autumn · Year One', title: 'I Love You', text: 'Three words that felt like coming home.' },
  { date: 'Rain · Year One & Two Months', title: 'In every storm', text: 'I find peace when I think of you.' },
  { date: 'Today', title: 'Still Writing', text: 'And the best chapters are yet to come.' },
];

function Milestone({ m, index }) {
  const isEven = index % 2 === 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-150px' }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex items-center gap-8 md:gap-16 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } flex-row`}
    >
      {/* Text card */}
      <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'} text-left pl-10 md:pl-0`}>
        <p className="font-hand text-lg text-primary mb-2">{m.date}</p>
        <h3 className="font-display italic text-3xl md:text-4xl text-foreground mb-3">
          {m.title}
        </h3>
        <p className="text-muted-foreground font-light max-w-sm md:ml-auto leading-relaxed">
          {m.text}
        </p>
      </div>

      {/* Center dot */}
      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-1/2 -translate-y-1/2 md:translate-y-0 md:top-auto md:relative">
        <motion.div
          whileInView={{ scale: [0, 1.3, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="relative w-4 h-4 rounded-full bg-primary shadow-glow"
        >
          <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-40" />
        </motion.div>
      </div>

      {/* Spacer for opposite side */}
      <div className="hidden md:block flex-1" />
    </motion.div>
  );
}

export default function Timeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const lineScale = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <section className="relative py-32 md:py-48 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center mb-24"
        >
          <p className="font-hand text-xl text-primary mb-4">the chronograph</p>
          <h2 className="font-display italic text-5xl md:text-7xl text-foreground">
            Our Journey
          </h2>
          <div className="mt-8 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Animated central line */}
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="absolute left-[7px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary to-transparent"
          />
          <div className="space-y-24 md:space-y-32">
            {milestones.map((m, i) => (
              <Milestone key={i} m={m} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}