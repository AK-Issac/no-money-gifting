import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Particles from './Particles';

interface OpeningSceneProps {
  onNext: () => void;
}

export default function OpeningScene({ onNext }: OpeningSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showButton, setShowButton] = useState(false);
  const lines = [
    "I know you're already my valentine.",
    "And I'm way too broke to afford flowers right now…",
    "So here's a virtual bouquet just for you, my love."
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const textElements = container.querySelectorAll('.text-line');

    const tl = gsap.timeline();

    textElements.forEach((el, index) => {
      tl.fromTo(
        el,
        { opacity: 0, y: 30, filter: 'blur(10px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.5,
          ease: 'power3.out',
          delay: index * 0.8,
        }
      );
    });

    tl.add(() => setShowButton(true), '+=0.5');

    gsap.fromTo(
      '.glow-button',
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'elastic.out(1, 0.5)',
        delay: 0.3,
      }
    );
  }, []);

  const handleClick = () => {
    gsap.to(containerRef.current, {
      opacity: 0,
      scale: 1.1,
      filter: 'blur(20px)',
      duration: 1,
      ease: 'power2.inOut',
      onComplete: onNext,
    });
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 flex flex-col items-center justify-center z-10"
    >
      <Particles type="hearts" count={15} />

      <div className="text-center px-6 max-w-3xl">
        {lines.map((line, index) => (
          <p
            key={index}
            className="text-line text-2xl md:text-4xl lg:text-5xl mb-6 font-serif text-white"
            style={{ textShadow: '0 0 30px rgba(255, 107, 157, 0.5)' }}
          >
            {line}
          </p>
        ))}

        {showButton && (
          <button
            onClick={handleClick}
            className="glow-button mt-12 px-12 py-4 text-xl md:text-2xl font-semibold text-white rounded-full relative overflow-hidden transition-transform hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #ff6b9d 0%, #ffa07a 100%)',
              boxShadow: '0 10px 40px rgba(255, 107, 157, 0.4), 0 0 60px rgba(255, 107, 157, 0.3)',
            }}
          >
            <span className="relative z-10">But first...</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-shimmer" />
          </button>
        )}
      </div>
    </div>
  );
}
