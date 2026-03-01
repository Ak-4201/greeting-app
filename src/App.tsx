import { useState, useCallback } from 'react';
import { ConfettiAnimation } from './animations/ConfettiAnimation';
import { PartyPopperAnimation } from './animations/PartyPopperAnimation';
import { GlowingBurstAnimation } from './animations/GlowingBurstAnimation';

type AnimationType = 'confetti' | 'popper' | 'burst';

const ANIMATIONS: AnimationType[] = ['confetti', 'popper', 'burst'];

function pickRandomAnimation(): AnimationType {
  return ANIMATIONS[Math.floor(Math.random() * ANIMATIONS.length)];
}

export default function App() {
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [activeAnimation, setActiveAnimation] = useState<AnimationType | null>(null);
  const [animationKey, setAnimationKey] = useState(0);

  const handleGreet = useCallback(() => {
    setGreeting(name.trim() ? `Hello ${name.trim()}` : 'Hello');
    setActiveAnimation(null);
    setAnimationKey((k) => k + 1);
    setTimeout(() => {
      setActiveAnimation(pickRandomAnimation());
    }, 0);
  }, [name]);

  return (
    <>
      <div className="animation-layer">
        {activeAnimation === 'confetti' && (
          <ConfettiAnimation key={`confetti-${animationKey}`} />
        )}
        {activeAnimation === 'popper' && (
          <PartyPopperAnimation key={`popper-${animationKey}`} />
        )}
        {activeAnimation === 'burst' && (
          <GlowingBurstAnimation key={`burst-${animationKey}`} />
        )}
      </div>

      <div className="app-container">
        <div className="greeting-card">
          <label htmlFor="name-input">Enter Your Name</label>
          <input
            id="name-input"
            type="text"
            placeholder="Type your name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGreet()}
            aria-label="Your name"
          />
          <button
            type="button"
            className="greet-btn"
            onClick={handleGreet}
            aria-label="Greet"
          >
            Greet
          </button>
          <p
            className={`greeting-message ${greeting ? 'visible' : ''}`}
            data-testid="greeting-message"
          >
            {greeting || '\u00A0'}
          </p>
        </div>
      </div>
    </>
  );
}
