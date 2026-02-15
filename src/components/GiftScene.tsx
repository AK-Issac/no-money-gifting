import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Particles from './Particles';
import FlowerCreator from './FlowerCreator';

interface GiftSceneProps {
  onReplay: () => void;
}

export default function GiftScene({ onReplay }: GiftSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [flowerCount, setFlowerCount] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Simple fade in for the container
    gsap.fromTo(
      container,
      { opacity: 0, filter: 'blur(20px)' },
      {
        opacity: 1,
        filter: 'blur(0px)',
        duration: 2,
        ease: 'power3.out',
      }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-10 flex flex-col items-center justify-center"
    >
      <Particles type="sparkles" count={30} />
      
      {/* Pass onReplay down to FlowerCreator */}
      <FlowerCreator 
        onFlowersCreated={setFlowerCount} 
        onReplay={onReplay} 
      />
    </div>
  );
}