import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const lines = [
  'My Mahal,',
  '',
  'If I could bottle every morning I’ve woken beside you,',
  'I would build a sea — and sail it for the rest of my life.',
  '',
  'You are my quietest thought and my loudest joy,',
  'the reason ordinary days feel extraordinary,',
  'the soft place my heart returns to, always.',
  '',
  'Thank you for choosing me, still.',
  '',
  'Forever yours,',
  '-Eben.'
];

export default function LoveLetter() {
  return (
    <section className="relative py-32 md:py-48 px-6 overflow-hidden">
      {/* Heartbeat background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04] dark:opacity-[0.06]">
        <Heart
          className="w-[80vw] h-[80vw] max-w-[700px] max-h-[700px] text-primary heartbeat"
          fill="currentColor"
          strokeWidth={0}
        />
      </div>

      <div className="relative max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center mb-20"
        >
          <p className="font-hand text-xl text-primary mb-4">the ink trace</p>
          <h2 className="font-display italic text-5xl md:text-7xl text-foreground">
            A Letter to You
          </h2>
          <div className="mt-8 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </motion.div>

        <div className="relative p-10 md:p-16 border border-border/50 bg-card/40 backdrop-blur-sm rounded-sm paper-texture">
          <div className="space-y-2">
            {lines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                whileInView={{ opacity: line ? 1 : 0, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 1.2, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                className={`${
                  line === ''
                    ? 'h-3'
                    : i === 0
                    ? 'font-hand text-3xl md:text-4xl text-primary'
                    : i === lines.length - 1
                    ? 'font-hand text-2xl md:text-3xl text-primary mt-6'
                    : 'font-display italic text-xl md:text-2xl text-foreground/90 leading-relaxed font-light'
                }`}
              >
                {line || '\u00A0'}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 2 }}
            className="mt-10 flex items-center gap-3"
          >
            <Heart
              className="w-5 h-5 text-primary heartbeat"
              fill="currentColor"
              strokeWidth={0}
            />
            <span className="font-hand text-xl text-primary"></span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}