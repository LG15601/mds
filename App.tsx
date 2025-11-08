import React, { useState } from 'react';
import { ROLES } from './constants';
import type { Role } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import CeoView from './views/CeoView';
import FinanceView from './views/FinanceView';
import TechnicalView from './views/TechnicalView';
import OperatorView from './views/OperatorView';
import TechnicianView from './views/TechnicianView';
import OperationsView from './views/OperationsView';

const App: React.FC = () => {
  const [activeRole, setActiveRole] = useState<Role>(ROLES.find(r => r.id === 'operations') || ROLES[0]); 

  const renderActiveView = () => {
    switch (activeRole.id) {
      case 'ceo':
        return <CeoView role={activeRole} />;
      case 'finance':
        return <FinanceView role={activeRole} />;
      case 'operations':
        return <OperationsView role={activeRole} />;
      case 'technical':
        return <TechnicalView role={activeRole} />;
      case 'operator':
        return <OperatorView role={activeRole} />;
      case 'technician':
        return <TechnicianView role={activeRole} />;
      default:
        return <OperationsView role={ROLES.find(r => r.id === 'operations')!} />;
    }
  };

  return (
    <div className="flex h-screen bg-blanc-casse text-bleu-nuit font-sans">
      <Sidebar roles={ROLES} activeRole={activeRole} setActiveRole={setActiveRole} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header activeRole={activeRole} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-blanc-casse p-6 lg:p-8">
          <div className="animate-fadeIn">
            {renderActiveView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;