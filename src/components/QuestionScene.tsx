import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Particles from './Particles';

interface QuestionSceneProps {
  onCorrectAnswer: () => void;
}

export default function QuestionScene({ onCorrectAnswer }: QuestionSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [answer, setAnswer] = useState('');
  const [message, setMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);

  const correctAnswers = ['daddy', 'papa', 'le plus beau'];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    gsap.fromTo(
      container,
      { opacity: 0, scale: 0.9, filter: 'blur(20px)' },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 1.5,
        ease: 'power3.out',
      }
    );

    gsap.fromTo(
      '.question-card',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out',
      }
    );

    setTimeout(() => inputRef.current?.focus(), 1500);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedAnswer = answer.toLowerCase().trim();

    if (correctAnswers.includes(normalizedAnswer)) {
      setIsCorrect(true);
      setMessage('Good girl. You deserve your gift.');

      gsap.to('.confetti-heart', {
        opacity: 1,
        scale: 1.5,
        duration: 0.5,
        stagger: 0.05,
      });

      gsap.to('.input-container', {
        scale: 1.05,
        boxShadow: '0 0 40px rgba(255, 215, 0, 0.6)',
        duration: 0.3,
      });

      setTimeout(() => {
        gsap.to(containerRef.current, {
          opacity: 0,
          scale: 0.9,
          filter: 'blur(20px)',
          duration: 1,
          onComplete: onCorrectAnswer,
        });
      }, 2000);
    } else {
      setMessage('Hmm... try again.');
      gsap.to('.input-container', {
        x: [-10, 10, -10, 10, 0],
        duration: 0.5,
        ease: 'power2.inOut',
      });
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 flex items-center justify-center z-10 px-6"
    >
      <Particles type="petals" count={25} />

      <div className="question-card relative">
        <div
          className="glass-card p-8 md:p-12 rounded-3xl max-w-lg w-full backdrop-blur-xl"
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3), inset 0 0 40px rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-red-500 flex items-center justify-center text-3xl animate-pulse-glow">
            💝
          </div>

          <h2 className="text-3xl md:text-4xl font-serif text-white text-center mb-4 mt-6">
            What's my name, baby girl?
          </h2>
          <p className="text-xl md:text-2xl text-pink-200 text-center mb-8 italic">
            What's my name?
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="input-container relative">
              <input
                ref={inputRef}
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl text-xl text-white bg-white/10 border-2 border-pink-300/30 focus:border-pink-400 focus:outline-none transition-all backdrop-blur-sm placeholder-pink-200/50"
                placeholder="Type your answer..."
                style={{
                  boxShadow: '0 10px 30px rgba(255, 107, 157, 0.2)',
                }}
              />
              <div className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(255, 107, 157, 0.2))',
                  opacity: isCorrect ? 1 : 0,
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 text-xl font-semibold text-white rounded-2xl transition-all hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
                boxShadow: '0 10px 30px rgba(255, 107, 157, 0.4)',
              }}
            >
              Submit
            </button>
          </form>

          {message && (
            <p
              className={`text-center mt-6 text-lg md:text-xl font-medium transition-all duration-300 ${
                isCorrect ? 'text-yellow-300' : 'text-pink-300'
              }`}
            >
              {message}
            </p>
          )}

          {isCorrect && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="confetti-heart absolute text-3xl opacity-0"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                >
                  💖
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
