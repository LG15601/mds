import React, { useState, useEffect } from 'react';

interface OpeningViewProps {
  onFinished: () => void;
}

const OpeningView: React.FC<OpeningViewProps> = ({ onFinished }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 500),   // Title appears
      setTimeout(() => setStep(2), 1500),  // Subtitle appears
      setTimeout(() => setStep(3), 2500),  // Partnership appears
      setTimeout(() => onFinished(), 4500) // Transition to next view
    ];
    return () => timers.forEach(clearTimeout);
  }, [onFinished]);

  const textStyle = "transition-all duration-1000 ease-in-out";

  return (
    <div className="min-h-screen w-full bg-blanc-casse flex items-center justify-center text-center p-4">
      <div className="space-y-8">
        <h1
          className={`${textStyle} ${step >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'} text-4xl sm:text-5xl md:text-6xl font-extrabold font-display tracking-tight text-bleu-nuit`}
        >
          Maintenance en 2026 :<br /> Technicien augmenté ou dépassé ?
        </h1>
        <p
          className={`${textStyle} ${step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'} text-xl sm:text-2xl text-bleu-nuit/80`}
          style={{ transitionDelay: '200ms' }}
        >
          Vision Orchestra Intelligence x Axenergie
        </p>
        <div
          className={`${textStyle} ${step >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <span className="inline-block border border-accent-bleu/50 bg-accent-bleu/10 text-accent-bleu text-sm font-medium px-4 py-1.5 rounded-full">
            Partenariat Exclusif
          </span>
        </div>
      </div>
    </div>
  );
};

export default OpeningView;