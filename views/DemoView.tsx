import React, { useEffect, useRef } from 'react';
import { auditData } from '../data/auditData';

interface DemoViewProps {
  onEnterApp: () => void;
  onPrevious: () => void;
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

const DemoView: React.FC<DemoViewProps> = ({ onEnterApp, onPrevious }) => {
  const addToRefs = useScrollAnimation();
  
  useEffect(() => {
      window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full bg-blanc-casse text-bleu-nuit font-sans animate-fadeIn">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        <header ref={addToRefs} className="text-center mb-24 scroll-animation">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-display text-bleu-nuit">
            {auditData.title}
          </h1>
          <p className="mt-4 text-xl sm:text-2xl text-bleu-nuit/70">{auditData.client}</p>
        </header>

        {auditData.sections.map((section) => (
          <section key={section.id} className="mb-24 max-w-5xl mx-auto">
            <h2 ref={addToRefs} className="scroll-animation text-2xl font-display font-bold mb-10 text-bleu-nuit border-b-2 border-bleu-gris-clair pb-3 uppercase tracking-widest">{section.title}</h2>
            
            {section.id === 'problems' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.points?.map((point, index) => (
                  <div ref={addToRefs} key={index} className="scroll-animation bg-white border border-red-500/20 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow" style={{ transitionDelay: `${index * 100}ms`}}>
                    <h3 className="font-bold font-display text-red-700 text-lg mb-2">{point.title}</h3>
                    <p className="text-bleu-nuit/80 text-sm">{point.description}</p>
                  </div>
                ))}
              </div>
            )}

            {section.id === 'vision' && (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.points?.map((point, index) => (
                  <div ref={addToRefs} key={index} className="scroll-animation bg-white border border-accent-bleu/20 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow" style={{ transitionDelay: `${index * 100}ms`}}>
                    <h3 className="font-bold font-display text-accent-bleu text-lg mb-2">{point.title}</h3>
                    <p className="text-bleu-nuit/80 text-sm">{point.description}</p>
                  </div>
                ))}
              </div>
            )}

            {section.id === 'roi-table' && section.table && (
                <div ref={addToRefs} className="scroll-animation overflow-x-auto bg-white border border-bleu-gris-clair rounded-xl shadow-md">
                    <table className="w-full text-left">
                        <thead className="border-b border-bleu-gris-clair">
                            <tr>
                                {section.table.headers.map(header => <th key={header} className="p-4 font-display font-semibold text-bleu-nuit/80">{header}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {section.table.rows.map((row, rowIndex) => (
                                <tr key={rowIndex} className="border-b border-bleu-gris-clair last:border-b-0 hover:bg-bleu-gris-clair/30">
                                    {row.map((cell, cellIndex) => 
                                        <td key={cellIndex} className={`p-4 text-sm ${cellIndex === 0 ? 'text-bleu-nuit font-medium' : 'text-bleu-nuit/80'}`}>
                                            {cell}
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            { (section.id === 'architecture' || section.id === 'success-factors') && (
                <ul className="space-y-4">
                    {section.points?.map((point, index) => (
                        <li ref={addToRefs} key={index} className="scroll-animation flex items-start bg-white p-4 rounded-lg border border-bleu-gris-clair" style={{ transitionDelay: `${index * 100}ms`}}>
                            <svg className="w-6 h-6 text-green-500 mr-4 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <p className="text-bleu-nuit/90" dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong class="text-bleu-nuit font-semibold">$1</strong>') }}></p>
                        </li>
                    ))}
                </ul>
            )}
            {/* FIX: Removed code block for a 'deployment' section that does not exist in the data source, which caused a compilation error. */}
            {section.id === 'roi-estimation' && section.points && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {section.points.map((item, index) => (
                         <div ref={addToRefs} key={index} className="scroll-animation bg-white p-6 rounded-xl border border-bleu-gris-clair shadow-md" style={{ transitionDelay: `${index * 100}ms`}}>
                            <p className="text-4xl font-bold font-display text-accent-bleu">{item.value}</p>
                            <p className="text-bleu-nuit/70 mt-2 text-sm">{item.description}</p>
                         </div>
                    ))}
                </div>
            )}

          </section>
        ))}
        
        <section ref={addToRefs} className="scroll-animation text-center bg-white p-10 rounded-xl border border-bleu-gris-clair shadow-lg">
             <h2 className="text-3xl font-bold mb-4 text-bleu-nuit font-display">{auditData.conclusion.title}</h2>
             <p className="max-w-4xl mx-auto text-bleu-nuit/80 mb-8">{auditData.conclusion.text}</p>
             <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <button
                    onClick={onPrevious}
                    className="bg-bleu-gris-clair/80 border border-transparent text-bleu-nuit font-bold py-3 px-8 rounded-lg text-lg hover:bg-bleu-gris-clair transform transition-all duration-300 w-full sm:w-auto font-display"
                >
                    Précédent : Étude de Marché
                </button>
                <button
                    onClick={onEnterApp}
                    className="bg-bleu-nuit text-white font-bold py-3 px-8 rounded-lg text-lg hover:scale-105 transform transition-transform duration-300 shadow-lg hover:shadow-bleu-nuit/30 w-full sm:w-auto font-display"
                >
                    Découvrir Notre Solution : Orchestra Intelligence
                </button>
             </div>
        </section>

      </div>
    </div>
  );
};

export default DemoView;