import React from 'react';

interface DemoPopupProps {
  onEnter: () => void;
}

const DemoPopup: React.FC<DemoPopupProps> = ({ onEnter }) => {
  return (
    <div className="fixed inset-0 bg-bleu-nuit/50 backdrop-blur-sm z-50 flex items-center justify-center animate-fadeIn p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-lg w-full text-center transform transition-all scale-95 hover:scale-100 duration-300">
        <div className="w-16 h-16 bg-accent-bleu/10 text-accent-bleu rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </div>
        <h2 className="text-3xl font-bold font-display text-bleu-nuit mb-4">Démonstration Interactive</h2>
        <p className="text-bleu-nuit/80 mb-8">
          Vous allez maintenant accéder à la simulation du CRM intelligent. Explorez les différents rôles pour voir comment les agents IA assistent chaque membre de l'équipe au quotidien.
        </p>
        <button
          onClick={onEnter}
          className="bg-accent-bleu text-white font-bold py-3 px-8 rounded-lg text-lg hover:scale-105 transform transition-transform duration-300 shadow-lg hover:shadow-accent-bleu/30 w-full sm:w-auto font-display"
        >
          Lancer la Démo
        </button>
      </div>
    </div>
  );
};

export default DemoPopup;
