import React from 'react';
import type { Role } from '../types';
import ChatInterface from '../components/ChatInterface';
import DashboardCard from '../components/DashboardCard';

interface OperatorViewProps {
  role: Role;
}

const SuggestedSlot: React.FC<{ time: string, technician: string, reason: string, color: 'accent-bleu' | 'bleu-nuit' }> = ({ time, technician, reason, color }) => (
    <button className={`w-full text-left p-3 rounded-lg transition-all border border-bleu-gris-clair hover:border-${color} bg-white hover:bg-blanc-casse`}>
        <p className={`font-semibold text-${color}`}>{time}</p>
        <p className="text-sm text-bleu-nuit">{technician}</p>
        <p className="text-xs italic text-bleu-nuit/60 mt-1">Écho: {reason}</p>
    </button>
);

const OperatorView: React.FC<OperatorViewProps> = ({ role }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      <div className="space-y-6 flex flex-col">
        <DashboardCard title="Analyse d'Appel en Direct (IA)" className="flex-1 flex flex-col p-0" titleClassName="px-6 pt-5">
          <div className="flex-1 space-y-4 overflow-y-auto px-6 pb-5">
            <p className="text-sm text-bleu-nuit/60 italic">Appel commencé avec +33 1 82 88 45 32...</p>
            <div className="p-3 bg-bleu-gris-clair/50 rounded-lg">
                <p className="text-accent-bleu font-semibold text-sm">Client :</p>
                <p className="text-bleu-nuit">"Bonjour, ma chaudière fait un bruit de cliquetis étrange et il n'y a plus d'eau chaude."</p>
                <div className="mt-2 text-xs text-amber-600">Tags IA : [Urgent] [Bruit] [Pas d'eau chaude]</div>
            </div>
             <div className="p-3 bg-bleu-gris-clair/50 rounded-lg">
                <p className="text-accent-bleu font-semibold text-sm">Client :</p>
                <p className="text-bleu-nuit">"C'est une Vaillant ecoTEC plus 832."</p>
                <div className="mt-2 text-xs text-amber-600">Tags IA : [Vaillant] [ecoTEC plus 832]</div>
            </div>
             <div className="p-3 bg-red-500/10 rounded-lg border-l-4 border-red-500">
                <p className="font-semibold text-red-800">Alerte IA : Urgence Élevée Détectée</p>
                <p className="text-sm text-red-900">"Pas d'eau chaude" est un problème prioritaire. Recommander une planification immédiate.</p>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="Profil Client & Planning" className="flex-1 flex flex-col p-0" titleClassName="px-6 pt-5">
            <div className="flex-1 space-y-4 px-6 pb-5">
              <div>
                <h4 className="font-bold text-bleu-nuit">Mme Anya Sharma</h4>
                <p className="text-sm text-bleu-nuit/70">14 Allée des Hérons, 75016 Paris</p>
                <p className="text-sm text-accent-bleu font-medium">Contrat de Service Or</p>
              </div>
              <div className="border-t border-bleu-gris-clair pt-4">
                <h5 className="font-semibold text-bleu-nuit/80 mb-2">Historique</h5>
                <ul className="list-disc list-inside text-sm text-bleu-nuit/70 space-y-1">
                    <li><span className="font-semibold text-bleu-nuit/90">14/01/2023 :</span> Entretien Annuel</li>
                    <li><span className="font-semibold text-bleu-nuit/90">03/11/2021 :</span> Remplacement pompe</li>
                </ul>
              </div>
              <div className="border-t border-bleu-gris-clair pt-4">
                <h5 className="font-semibold text-bleu-nuit/80 mb-2">Créneaux Suggérés par Écho</h5>
                <div className="space-y-2">
                    <SuggestedSlot 
                        time="Demain - 10:00-12:00" 
                        technician="Avec Julien Leclerc" 
                        reason="Optimise le trajet, technicien déjà dans le secteur."
                        color="accent-bleu"
                    />
                    <SuggestedSlot 
                        time="Demain - 14:00-16:00" 
                        technician="Avec Léa Martin" 
                        reason="Expertise confirmée sur les modèles Vaillant."
                        color="bleu-nuit"
                    />
                </div>
              </div>
            </div>
        </DashboardCard>
      </div>
      
      <div className="lg:col-span-1 h-full min-h-[600px] lg:min-h-0">
        <ChatInterface role={role} />
      </div>

    </div>
  );
};

export default OperatorView;