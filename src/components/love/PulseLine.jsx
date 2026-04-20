import React, { useEffect, useState } from 'react';

export default function PulseLine() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed left-0 top-0 h-full w-px z-40 pointer-events-none">
      <div
        className="w-px bg-gradient-to-b from-transparent via-primary to-transparent transition-[height] duration-150"
        style={{
          height: `${progress * 100}%`,
          boxShadow: '0 0 12px hsl(var(--primary) / 0.8)',
        }}
      />
    </div>
  );
}