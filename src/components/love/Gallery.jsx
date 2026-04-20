import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const images = [
  { src: 'src/components/675030614_3921057724692481_1301424210553323060_n.jpg', alt: 'Video Call', caption: 'Our First Video Call Where We Finally Saw Each Other.', top: '0%', left: '4%', w: 'w-[42%] md:w-[26%]', rotate: '-rotate-2', z: 10 },
  { src: 'src/components/91036d99-5a28-4049-b14d-951bd2419bb1 (67).jpg', alt: 'First Meet', caption: 'Our First Meeting Across the Distance', top: '8%', left: '42%', w: 'w-[48%] md:w-[30%]', rotate: 'rotate-1', z: 20 },
  { src: 'src/components/91036d99-5a28-4049-b14d-951bd2419bb1 (37).jpg', alt: 'Beach walk', caption: 'Our First Monthsary Together: A Beach Escape', top: '34%', left: '8%', w: 'w-[52%] md:w-[34%]', rotate: 'rotate-2', z: 15 },
  { src: 'src/components/672426770_1460425319083031_7815105174684604020_n.jpg', alt: 'Concert Date', caption: 'A Night of Music Together', top: '42%', left: '58%', w: 'w-[38%] md:w-[24%]', rotate: '-rotate-1', z: 25 },
  { src: 'src/components/671283081_2026065384982389_4816519638356338407_n.jpg', alt: 'My Number One Supporter', caption: 'My Safe Place and Biggest Supporter', top: '72%', left: '18%', w: 'w-[36%] md:w-[22%]', rotate: '-rotate-3', z: 18 },
  { src: 'src/components/669031780_966819442952463_1153513215428113347_n.jpg', alt: 'My Pillow', caption: 'My Soft Place to Rest—You', top: '68%', left: '55%', w: 'w-[42%] md:w-[28%]', rotate: 'rotate-2', z: 12 },
];

export default function Gallery() {
  const [active, setActive] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="relative py-32 md:py-48 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center mb-20"
        >
          <p className="font-hand text-xl text-primary mb-4">the memory ether</p>
          <h2 className="font-display italic text-5xl md:text-7xl text-foreground">
            Gallery of Moments
          </h2>
          <div className="mt-8 mx-auto h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
          <p className="mt-8 text-muted-foreground font-light max-w-xl mx-auto">
            A scatter of in-between moments — the quiet frames that tell the real story.
          </p>
        </motion.div>

        {/* Scatter canvas */}
        <div className="relative w-full h-[140vh] md:h-[120vh]">
          {images.map((img, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(img)}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1.2, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.05, zIndex: 50 }}
              className={`absolute ${img.w} ${img.rotate} group cursor-pointer transition-all duration-700`}
              style={{
                top: img.top,
                left: img.left,
                zIndex: img.z,
                filter:
                  hoveredIndex !== null && hoveredIndex !== i
                    ? 'blur(2px) brightness(0.6)'
                    : 'none',
                transition: 'filter 0.7s ease',
              }}
              aria-label={`View ${img.alt}`}
            >
              <div className="relative overflow-hidden rounded-sm shadow-2xl border border-border/40 transition-all duration-700 group-hover:shadow-glow group-hover:border-primary/40">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <p className="absolute bottom-3 left-4 right-4 font-hand text-base md:text-lg text-primary-foreground drop-shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  {img.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-2xl flex items-center justify-center p-6 cursor-pointer"
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Close image"
              className="absolute top-8 right-8 w-11 h-11 rounded-full border border-border hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl max-h-[85vh] w-full flex flex-col items-center"
            >
              <img
                src={active.src}
                alt={active.alt}
                className="max-h-[75vh] w-auto object-contain rounded-sm shadow-glow"
              />
              <p className="mt-6 font-hand text-2xl text-primary">{active.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}