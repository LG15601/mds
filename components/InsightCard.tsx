import React from 'react';

interface InsightCardProps {
  icon: React.ReactNode;
  title: string;
  text: string;
  confidence?: 'high' | 'medium' | 'low';
}

const InsightCard: React.FC<InsightCardProps> = ({ icon, title, text, confidence }) => {
    const confidenceColors = {
        high: 'border-l-green-500',
        medium: 'border-l-amber-500',
        low: 'border-l-red-500',
    };
  
  return (
    <div className={`bg-bleu-gris-clair/40 p-4 rounded-lg flex items-start space-x-4 border-l-4 ${confidence ? confidenceColors[confidence] : 'border-l-accent-bleu'} transition-all hover:bg-bleu-gris-clair/70 hover:shadow-sm`}>
        <div className="flex-shrink-0 text-bleu-nuit bg-white/50 p-2 rounded-full">{icon}</div>
        <div>
            <h4 className="font-semibold text-bleu-nuit">{title}</h4>
            <p className="text-sm text-bleu-nuit/80">{text}</p>
        </div>
    </div>
  );
};

export default InsightCard;