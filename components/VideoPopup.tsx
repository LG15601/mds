import React from 'react';

interface VideoPopupProps {
  videoUrl: string;
  onClose: () => void;
}

const VideoPopup: React.FC<VideoPopupProps> = ({ videoUrl, onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-bleu-nuit/60 backdrop-blur-sm z-50 flex items-center justify-center animate-fadeIn p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl transform transition-all duration-300 scale-95 hover:scale-100 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full" style={{ paddingBottom: '56.25%' /* 16:9 Aspect Ratio */ }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={videoUrl}
            title="Démonstration Agent IA Vision"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <div className="p-6">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-lg font-bold font-display text-bleu-nuit">Exemple d'Agent IA Vision (Bêta)</h3>
                    <p className="text-sm text-bleu-nuit/80 mt-2">
                        Ceci est un simple exemple d'un agent doté de vision. Cette technologie est adaptable et personnalisable pour accompagner vos équipes sur le terrain ou assister vos clients afin de qualifier les pannes. L'objectif : réduire les interventions inutiles grâce à un accompagnement pas-à-pas simple et efficace.
                    </p>
                </div>
                <button
                    onClick={onClose}
                    className="ml-4 flex-shrink-0 bg-bleu-gris-clair text-bleu-nuit rounded-full p-2 hover:bg-bleu-gris-clair/70 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-bleu"
                    aria-label="Fermer la vidéo"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPopup;
