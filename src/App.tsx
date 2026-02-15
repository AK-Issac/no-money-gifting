import { useState } from 'react';
import OpeningScene from './components/OpeningScene';
import QuestionScene from './components/QuestionScene';
import GiftScene from './components/GiftScene';

function App() {
  const [scene, setScene] = useState<'opening' | 'question' | 'gift'>('opening');

  const handleOpeningNext = () => setScene('question');
  const handleCorrectAnswer = () => setScene('gift');
  const handleReplay = () => setScene('opening');

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-rose-900 animate-gradient" />

      <div className="fixed inset-0 bg-gradient-radial from-transparent via-transparent to-black/40" />

      {scene === 'opening' && <OpeningScene onNext={handleOpeningNext} />}
      {scene === 'question' && <QuestionScene onCorrectAnswer={handleCorrectAnswer} />}
      {scene === 'gift' && <GiftScene onReplay={handleReplay} />}
    </div>
  );
}

export default App;
