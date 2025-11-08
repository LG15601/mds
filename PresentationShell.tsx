import React, { useState } from 'react';
import App from './App';
import DemoView from './views/DemoView';
import MarketStudyView from './views/MarketStudyView';
import OpeningView from './views/OpeningView';
import OrchestraIntelligenceView from './views/OrchestraIntelligenceView';
import DemoPopup from './components/DemoPopup';

type PresentationStep = 'opening' | 'market-study' | 'audit' | 'orchestra' | 'app';

const PresentationShell: React.FC = () => {
  const [step, setStep] = useState<PresentationStep>('opening');
  const [showDemoPopup, setShowDemoPopup] = useState<boolean>(false);

  const handleShowPopup = () => {
    setShowDemoPopup(true);
  };

  const handleStartApp = () => {
    setShowDemoPopup(false);
    setStep('app');
  };

  const renderCurrentStep = () => {
    switch (step) {
      case 'opening':
        return <OpeningView onFinished={() => setStep('market-study')} />;
      case 'market-study':
        return <MarketStudyView onNext={() => setStep('audit')} />;
      case 'audit':
        return <DemoView onEnterApp={() => setStep('orchestra')} onPrevious={() => setStep('market-study')} />;
      case 'orchestra':
          return <OrchestraIntelligenceView onNext={handleShowPopup} onPrevious={() => setStep('audit')} />;
      case 'app':
        return <App />;
      default:
        return <OpeningView onFinished={() => setStep('market-study')} />;
    }
  };
  
  return (
    <>
      {renderCurrentStep()}
      {showDemoPopup && <DemoPopup onEnter={handleStartApp} />}
    </>
  );
};

export default PresentationShell;