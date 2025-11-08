import React, { useState, useEffect, useRef } from 'react';
import VideoPopup from '../components/VideoPopup';

interface OrchestraIntelligenceViewProps {
  onNext: () => void;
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

const SectionIcon: React.FC<{icon: string}> = ({ icon }) => {
    const icons: {[key: string]: React.ReactNode} = {
        mission: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>,
        partnership: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
        results: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>,
        brain: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4.5 4.5 0 0 0-4.5 4.5c0 1.43 1.25 3.33 3.5 5.5 2.25 2.17 3.5 3.32 3.5 5.5a4.5 4.5 0 0 0 9 0c0-2.18-1.25-3.33-3.5-5.5C17.75 9.83 16.5 7.93 16.5 6.5A4.5 4.5 0 0 0 12 2Z"/><path d="M12 2a4.5 4.5 0 0 1 4.5 4.5c0 1.43-1.25 3.33-3.5 5.5-2.25 2.17-3.5 3.32-3.5 5.5a4.5 4.5 0 0 1-9 0c0-2.18 1.25-3.33 3.5-5.5C5.25 9.83 6.5 7.93 6.5 6.5A4.5 4.5 0 0 1 12 2Z"/><path d="M12 17.5a2.5 2.5 0 0 1-2.5-2.5c0-1.55 1.25-2.73 2.5-4.5 1.25 1.77 2.5 2.95 2.5 4.5A2.5 2.5 0 0 1 12 17.5Z"/><path d="M5 11.5c0 1.55-.25 2.73-1.5 4.5"/><path d="M19 11.5c0 1.55.25 2.73 1.5 4.5"/></svg>,
    };
    return <div className="p-3 bg-bleu-gris-clair/50 rounded-full text-accent-bleu mb-4">{icons[icon]}</div>;
}

const OrchestraIntelligenceView: React.FC<OrchestraIntelligenceViewProps> = ({ onNext, onPrevious }) => {
  const addToRefs = useScrollAnimation();
  const [showVideoPopup, setShowVideoPopup] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="min-h-screen w-full bg-blanc-casse text-bleu-nuit font-sans animate-fadeIn">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          
          <header ref={addToRefs} className="text-center mb-24 scroll-animation">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-bleu-nuit font-display">
              Orchestra Intelligence
            </h1>
            <p className="mt-4 text-xl sm:text-2xl text-bleu-nuit/70">L’intelligence claire, utile et humaine pour Axenergie</p>
          </header>

          {/* Mission & Philosophie */}
          <section ref={addToRefs} className="scroll-animation mb-20 max-w-5xl mx-auto text-center">
              <h2 className="text-2xl font-display font-bold mb-8 text-bleu-nuit uppercase tracking-widest">Notre Mission</h2>
              <p className="text-lg text-bleu-nuit/80 mb-12">
                  Orchestra Intelligence aide les dirigeants et leurs équipes à comprendre, tester et intégrer l’IA dans leurs métiers — sans jargon, sans complexité, avec une approche mesurable et humaine.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white p-6 rounded-lg border border-bleu-gris-clair shadow-sm">
                      <h3 className="font-bold text-accent-bleu font-display text-xl mb-2">Clarté</h3>
                      <p className="text-sm text-bleu-nuit/70">Vulgariser et rendre l’IA accessible à tous les niveaux de l'entreprise.</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-bleu-gris-clair shadow-sm">
                      <h3 className="font-bold text-accent-bleu font-display text-xl mb-2">Utilité</h3>
                      <p className="text-sm text-bleu-nuit/70">Chaque projet doit générer du temps gagné ou de la valeur mesurable.</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-bleu-gris-clair shadow-sm">
                      <h3 className="font-bold text-accent-bleu font-display text-xl mb-2">Humanité</h3>
                      <p className="text-sm text-bleu-nuit/70">L’IA amplifie les talents et l'expertise métier, elle ne les remplace pas.</p>
                  </div>
              </div>
          </section>

          {/* Structure & Pôles */}
          <section ref={addToRefs} className="scroll-animation mb-20 max-w-5xl mx-auto">
              <h2 className="text-center text-2xl font-display font-bold mb-10 text-bleu-nuit uppercase tracking-widest">Deux Pôles pour une Transformation Complète</h2>
               <div className="flex flex-col md:flex-row gap-8 items-stretch">
                  <div className="md:w-1/2 bg-white p-8 rounded-xl border border-bleu-gris-clair flex flex-col items-center text-center shadow-md">
                      <h3 className="text-3xl font-display font-bold text-bleu-nuit">ORCHESTRA FORMATION 🎓</h3>
                      <p className="font-semibold text-bleu-nuit/70 mb-4">Comprendre & apprendre</p>
                      <p className="text-bleu-nuit/80 text-sm flex-grow">Des formations concrètes pour comprendre, tester et intégrer l’IA dans votre métier. Nous nous assurons que vos équipes sont prêtes et engagées dans la transformation.</p>
                  </div>
                  <div className="md:w-1/2 bg-white p-8 rounded-xl border-2 border-accent-bleu flex flex-col items-center text-center shadow-lg">
                      <h3 className="text-3xl font-display font-bold text-accent-bleu">ORCHESTRA STUDIO ⚙️</h3>
                       <p className="font-semibold text-bleu-nuit/70 mb-4">Diagnostiquer & automatiser</p>
                      <p className="text-bleu-nuit/80 text-sm flex-grow">Nous développons des solutions d’agents IA sur-mesure : audits de processus, copilotes, et agents IA métiers pour résoudre vos problématiques les plus critiques.</p>
                  </div>
               </div>
          </section>
          
          {/* Qu'est-ce qu'un Agent IA ? */}
          <section ref={addToRefs} className="scroll-animation mb-20 max-w-5xl mx-auto bg-white border border-bleu-gris-clair rounded-xl p-8 md:p-12 shadow-md">
              <div className="text-center">
                  <SectionIcon icon="brain" />
                  <h2 className="text-3xl font-bold text-bleu-nuit font-display mb-4">Qu'est-ce qu'un Agent IA ?</h2>
                  <p className="text-bleu-nuit/80 mb-8 max-w-3xl mx-auto">
                      Pensez à un Agent IA comme à un employé digital spécialisé. Il ne se contente pas d'exécuter une tâche, il agit de manière autonome pour atteindre un objectif. Chaque agent possède :
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left text-sm mb-8">
                        <div className="bg-bleu-gris-clair/30 p-4 rounded-lg">🧠 <strong className="block text-bleu-nuit">Un Cerveau :</strong> Le modèle de langage (Gemini) qui lui permet de raisonner, comprendre et planifier.</div>
                        <div className="bg-bleu-gris-clair/30 p-4 rounded-lg">🗃️ <strong className="block text-bleu-nuit">Une Mémoire :</strong> Pour se souvenir des interactions passées et apprendre en continu.</div>
                        <div className="bg-bleu-gris-clair/30 p-4 rounded-lg">🛠️ <strong className="block text-bleu-nuit">Des Outils :</strong> L'accès à votre CRM, à des API externes, à Google Maps, etc.</div>
                        <div className="bg-bleu-gris-clair/30 p-4 rounded-lg">👁️ <strong className="block text-bleu-nuit">Des Sens :</strong> La capacité de voir (analyser des images), d'entendre et de parler (traiter l'audio).</div>
                  </div>
                  <button
                      onClick={() => setShowVideoPopup(true)}
                      className="bg-accent-bleu/10 text-accent-bleu font-bold py-3 px-6 rounded-lg hover:bg-accent-bleu/20 transform transition-all duration-300 font-display flex items-center justify-center mx-auto"
                  >
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M15 12.33a1 1 0 0 0-1-1 1 1 0 0 0-1 1v1.34a1 1 0 0 0 1 1 1 1 0 0 0 1-1Z"/><path d="M2 8.5c0-2.3.9-3.4 3-3.5h14c2.1.1 3 1.2 3 3.5v7c0 2.3-.9 3.4-3 3.5H5c-2.1-.1-3-1.2-3-3.5a.9.9 0 0 1-.4-1.5 1 1 0 0 1 1.4-.4Z"/><path d="M12 11.33v3.34"/></svg>
                      Voir un exemple d'Agent Vision (Bêta)
                  </button>
              </div>
          </section>

          {/* Partenariat Axenergie */}
          <section ref={addToRefs} className="scroll-animation mb-20 max-w-5xl mx-auto bg-white border border-bleu-gris-clair rounded-xl p-8 md:p-12 shadow-lg">
              <div className="text-center">
                   <SectionIcon icon="partnership" />
                  <h2 className="text-3xl font-bold text-bleu-nuit font-display mb-4">Un Partenariat Stratégique pour Axenergie</h2>
                  <p className="text-bleu-nuit/80 mb-6">Notre proposition va au-delà d'un simple projet. Nous proposons de co-développer avec vous des **Agents IA exclusifs, packagés et standardisés** pour les besoins uniques du réseau Axenergie.</p>
                  <div className="text-left grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="bg-bleu-gris-clair/30 p-4 rounded-lg"><strong>Standardisation :</strong> Déployer des solutions IA cohérentes et éprouvées sur l'ensemble de votre réseau.</div>
                      <div className="bg-bleu-gris-clair/30 p-4 rounded-lg"><strong>Exclusivité :</strong> Créer un avantage concurrentiel durable que vos compétiteurs ne pourront pas répliquer.</div>
                      <div className="bg-bleu-gris-clair/30 p-4 rounded-lg"><strong>Scalabilité :</strong> Une architecture pensée pour une adoption facile par toutes les agences, quelle que soit leur taille.</div>
                      <div className="bg-bleu-gris-clair/30 p-4 rounded-lg"><strong>Capitalisation :</strong> Transformer l'expertise de chaque technicien en une mémoire collective intelligente pour tout le réseau.</div>
                  </div>
              </div>
          </section>

           {/* Résultats concrets */}
          <section ref={addToRefs} className="scroll-animation mb-20 max-w-5xl mx-auto">
               <div className="text-center">
                  <SectionIcon icon="results" />
                  <h2 className="text-3xl font-bold text-bleu-nuit font-display mb-4">Exemples de Résultats Concrets</h2>
                   <p className="text-bleu-nuit/80 mb-8">L’IA ne remplace pas votre équipe. Elle lui donne du souffle.</p>
              </div>
               <div className="overflow-x-auto bg-white border border-bleu-gris-clair rounded-xl shadow-md">
                  <table className="w-full text-left">
                      <thead className="border-b border-bleu-gris-clair bg-bleu-gris-clair/30">
                          <tr>
                              <th className="p-4 font-display font-semibold text-bleu-nuit/80">Domaine d'Application</th>
                              <th className="p-4 font-display font-semibold text-bleu-nuit/80">Cas d’usage IA</th>
                              <th className="p-4 font-display font-semibold text-bleu-nuit/80">Impact observé</th>
                          </tr>
                      </thead>
                      <tbody>
                          <tr className="border-b border-bleu-gris-clair hover:bg-bleu-gris-clair/20"><td className="p-4 text-sm text-bleu-nuit font-medium">Planification & Dispatch</td><td className="p-4 text-sm text-bleu-nuit/80">Optimisation des tournées en temps réel</td><td className="p-4 text-sm text-green-600 font-bold">-25% de coûts kilométriques</td></tr>
                          <tr className="border-b border-bleu-gris-clair hover:bg-bleu-gris-clair/20"><td className="p-4 text-sm text-bleu-nuit font-medium">Support Client</td><td className="p-4 text-sm text-bleu-nuit/80">Pré-diagnostic par IA à l'appel initial</td><td className="p-4 text-sm text-green-600 font-bold">+18% de résolution au premier passage</td></tr>
                          <tr className="border-b border-bleu-gris-clair hover:bg-bleu-gris-clair/20"><td className="p-4 text-sm text-bleu-nuit font-medium">Maintenance Prédictive</td><td className="p-4 text-sm text-bleu-nuit/80">Détection des pannes avant qu'elles ne surviennent</td><td className="p-4 text-sm text-green-600 font-bold">-30% d'interventions d'urgence</td></tr>
                          <tr className="hover:bg-bleu-gris-clair/20"><td className="p-4 text-sm text-bleu-nuit font-medium">Gestion des Stocks</td><td className="p-4 text-sm text-bleu-nuit/80">Prévision des besoins en pièces détachées</td><td className="p-4 text-sm text-green-600 font-bold">-40% de ruptures de stock critiques</td></tr>
                      </tbody>
                  </table>
              </div>
          </section>

          {/* Conclusion / Vision */}
          <section ref={addToRefs} className="scroll-animation text-center bg-bleu-nuit text-blanc-casse p-10 rounded-xl shadow-lg">
               <h2 className="text-3xl font-bold mb-6 font-display">Notre Vision</h2>
               <div className="max-w-4xl mx-auto space-y-4 text-bleu-gris-clair">
                  <p>Chez Orchestra Intelligence, nous croyons que l’intelligence artificielle ne doit pas remplacer l’humain — mais le libérer.</p>
                  <p>Libérer du temps. Libérer de la complexité. Libérer le potentiel de chaque équipe.</p>
                  <p className="font-bold text-white text-lg pt-4">Nous formons pour comprendre.<br/>Nous automatisons pour respirer.</p>
                  <p>Parce que la vraie transformation n’est pas technologique — elle est humaine, méthodique et mesurable.</p>
               </div>
               <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12">
                  <button
                      onClick={onPrevious}
                      className="bg-bleu-gris-clair/80 border border-transparent text-bleu-nuit font-bold py-3 px-8 rounded-lg text-lg hover:bg-bleu-gris-clair transform transition-all duration-300 w-full sm:w-auto font-display"
                  >
                      Précédent : L'Audit MDS
                  </button>
                  <button
                      onClick={onNext}
                      className="bg-accent-bleu text-white font-bold py-3 px-8 rounded-lg text-lg hover:scale-105 transform transition-transform duration-300 shadow-lg hover:shadow-accent-bleu/30 w-full sm:w-auto font-display"
                  >
                      Lancer la Démonstration du CRM
                  </button>
               </div>
          </section>

        </div>
      </div>
      {showVideoPopup && (
        <VideoPopup
          videoUrl="https://drive.google.com/file/d/1FyZNvOdlKR0ubbInXB-tPSBaZzPbwywA/preview"
          onClose={() => setShowVideoPopup(false)}
        />
      )}
    </>
  );
};

export default OrchestraIntelligenceView;
