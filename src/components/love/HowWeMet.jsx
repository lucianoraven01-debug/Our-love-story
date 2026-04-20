import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function HowWeMet() {
  return (
    <section className="relative py-32 md:py-48 px-6 paper-texture">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="font-hand text-xl text-primary mb-4">chapter one</p>
          <h2 className="font-display italic text-5xl md:text-7xl text-foreground">
            How We Met
          </h2>
          <div className="mt-8 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {[
            {
              when: 'Just a quiet day',
              text: "I remember that day—it felt completely normal and incredibly boring. So I decided to download Litmatch and tried the voice game. I talked to all sorts of people until only one voice game was left, (since you’re only allowed ten tries). And in that very last voice game, you were the one I talked to.",
            },
            {
              when: 'First conversation',
              text: "When we first started talking, I pretended to be shy while you kept laughing. Our conversation stretched on, as if we had known each other for a long time. Eventually, we found our way to Instagram—without me realizing that it would become the beginning of the story we would build together.",
            },
            {
              when: 'The day we became one',
              text: "February 09, 2025. The day we became us. My happiness that day was beyond words—I couldn’t name what my heart was feeling, because I thought it was all just a joke. And yet, I had already fallen for you, quietly and shyly. I never imagined that simple laughter and late conversations would one day bloom into love.",
            },
            {
              when: 'And then',
              text: "That was where the story began—the one I never want to end, the one I wish would last a lifetime. I want to create more memories with you, and you are the one I want to be with in everything I do.",
            },
          ].map((card, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group relative p-8 md:p-10 rounded-sm border border-border/60 bg-card/30 backdrop-blur-sm transition-all duration-700 hover:border-primary/40 hover:bg-card/60 hover:shadow-glow"
            >
              <div className="flex items-center gap-3 mb-5">
                <Heart
                  className="w-4 h-4 text-primary heartbeat"
                  fill="currentColor"
                  strokeWidth={0}
                />
                <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-light">
                  {card.when}
                </span>
              </div>
              <p className="font-display text-xl md:text-2xl leading-relaxed text-foreground/90 italic font-light">
                {card.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}