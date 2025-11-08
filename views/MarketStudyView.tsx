import React, { useEffect, useRef } from 'react';
import { marketStudyData } from '../data/marketStudyData';

interface MarketStudyViewProps {
  onNext: () => void;
}

const useScrollAnimation = () => {
  const animatedElementsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    animatedElementsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el: HTMLElement | null) => {
    if (el && !animatedElementsRef.current.includes(el)) {
      animatedElementsRef.current.push(el);
    }
  };

  return addToRefs;
};

const SectionIcon: React.FC<{icon: string}> = ({ icon }) => {
    const icons: {[key: string]: React.ReactNode} = {
        rocket: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.3.05-3.1S5.21 15.66 4.5 16.5z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.87 12.87 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>,
        users: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
        chart: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>,
        warning: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>,
        danger: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>,
        balance: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V7.5M5 7.5h14M3 7.5S4 3 7.5 3s4.5 4.5 4.5 4.5M16.5 3c3.5 0 4.5 4.5 4.5 4.5"/></svg>,
    };
    return <div className="p-3 bg-bleu-gris-clair/50 rounded-full mb-4 self-start">{icons[icon]}</div>;
}

const MarketStudyView: React.FC<MarketStudyViewProps> = ({ onNext }) => {
  const addToRefs = useScrollAnimation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full bg-blanc-casse text-bleu-nuit font-sans animate-fadeIn">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        <header ref={addToRefs} className="text-center mb-16 scroll-animation">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-bleu-nuit font-display">
            {marketStudyData.mainTitle}
          </h1>
          <p className="mt-4 text-xl sm:text-2xl text-bleu-nuit/70">{marketStudyData.subtitle}</p>
        </header>
        
        <div ref={addToRefs} className="scroll-animation text-center mb-16 text-sm text-bleu-nuit/60 max-w-5xl mx-auto">
            <p className="font-semibold mb-2">Sources :</p>
            <div className="flex justify-center gap-x-6 gap-y-2 flex-wrap">
                <a href="https://www.xerfi.com/presentationetude/le-marche-des-reseaux-collectifs-de-chauffage-et-de-climatisation_SCO06/1000" target="_blank" rel="noopener noreferrer" className="hover:text-accent-bleu transition-colors">Xerfi - Marché des réseaux de chauffage</a>
                <a href="https://www.entreprises.gouv.fr/espace-presse/plan-daction-pour-produire-1-million-de-pompes-chaleur-en-france" target="_blank" rel="noopener noreferrer" className="hover:text-accent-bleu transition-colors">Gouv.fr - Plan Pompes à Chaleur</a>
                <a href="https://media-publications.bcg.com/BCG-Executive-Perspectives-Future-of-Field-Service-with-AI-2025-EP13-18Mar2025.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-accent-bleu transition-colors">BCG - AI in Field Service (2025)</a>
            </div>
        </div>

        {marketStudyData.sections.map((section, index) => (
          <section key={index} ref={addToRefs} className="scroll-animation mb-16 max-w-5xl mx-auto bg-white border border-bleu-gris-clair rounded-xl p-8 shadow-md" style={{ transitionDelay: `${index * 100}ms`}}>
            <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-2/3">
                    <div className="flex items-center gap-4 mb-4">
                       <div className="p-3 bg-bleu-gris-clair/50 rounded-full text-accent-bleu"> <SectionIcon icon={section.icon}/></div>
                        <h2 className="text-2xl font-bold text-bleu-nuit font-display">{section.title}</h2>
                    </div>
                    <p className="text-bleu-nuit/90 mb-4" dangerouslySetInnerHTML={{ __html: section.content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-bleu-nuit font-semibold">$1</strong>') }} />
                    {section.details && <p className="text-sm text-bleu-nuit/70 italic" dangerouslySetInnerHTML={{ __html: section.details.replace(/\*\*(.*?)\*\*/g, '<strong class="text-bleu-nuit/90 font-semibold">$1</strong>') }} />}
                </div>
                {section.stats && (
                    <div className="md:w-1/3 grid grid-cols-2 md:grid-cols-1 gap-4">
                        {section.stats.map(stat => (
                            <div key={stat.label} className="text-center bg-bleu-gris-clair/30 p-4 rounded-lg border border-bleu-gris-clair">
                                <p className="text-3xl font-bold text-accent-bleu font-display">{stat.value}</p>
                                <p className="text-xs text-bleu-nuit/60 uppercase tracking-wider">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
          </section>
        ))}
        
        <section ref={addToRefs} className="scroll-animation text-center bg-white p-10 rounded-xl border border-bleu-gris-clair shadow-lg max-w-5xl mx-auto">
             <h2 className="text-3xl font-bold mb-4 text-bleu-nuit font-display">{marketStudyData.conclusion.title}</h2>
             <p className="max-w-4xl mx-auto text-bleu-nuit/80 mb-8" dangerouslySetInnerHTML={{ __html: marketStudyData.conclusion.text.replace(/\*\*(.*?)\*\*/g, '<strong class="text-bleu-nuit font-semibold">$1</strong>') }} />
             <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
                 <button
                    onClick={onNext}
                    className="bg-bleu-nuit text-white font-bold py-3 px-8 rounded-lg text-lg hover:scale-105 transform transition-transform duration-300 shadow-lg hover:shadow-bleu-nuit/30 w-full sm:w-auto font-display"
                 >
                    Suivant : L'Audit pour MDS
                 </button>
             </div>
        </section>

      </div>
    </div>
  );
};

export default MarketStudyView;