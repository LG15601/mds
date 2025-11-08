import React, { useState } from 'react';
import type { Role } from '../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, AreaChart, Area } from 'recharts';
import DashboardCard from '../components/DashboardCard';
import ChatInterface from '../components/ChatInterface';
import { MOCK_WEATHER_IMPACT_DATA, MOCK_PROACTIVE_PARTS, MOCK_RISK_ZONES, MapPinIcon, FireIcon } from '../constants';

interface OperationsViewProps {
  role: Role;
}

const OperationsView: React.FC<OperationsViewProps> = ({ role }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  return (
    <>
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DashboardCard title="Prévisions Météo & Impact sur les Pannes">
            <p className="text-sm text-bleu-nuit/70 mb-4">Prévision de pannes basée sur la chute des températures.</p>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={MOCK_WEATHER_IMPACT_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                 <defs>
                    <linearGradient id="colorFailures" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5073FF" stopOpacity={0.7}/>
                    <stop offset="95%" stopColor="#5073FF" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
                <YAxis yAxisId="left" stroke="#5073FF" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke="#F59E0B" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', border: '1px solid #DDE3EE', color: '#1B1F3B', borderRadius: '0.5rem' }} />
                <Legend wrapperStyle={{ fontSize: '0.875rem' }} />
                <Area yAxisId="left" type="monotone" dataKey="predicted_failures" name="Pannes Prédites" stroke="#5073FF" strokeWidth={2} fill="url(#colorFailures)" />
                <Area yAxisId="right" type="monotone" dataKey="temp" name="Temp (°C)" stroke="#F59E0B" strokeWidth={2} fill="url(#colorTemp)" />
              </AreaChart>
            </ResponsiveContainer>
          </DashboardCard>

          <DashboardCard title="Commandes de Pièces Proactives (IA)">
              <p className="text-sm text-bleu-nuit/70 mb-4">Suggestions de commande basées sur les tendances de pannes.</p>
              <div className="space-y-3">
                  {MOCK_PROACTIVE_PARTS.map(item => (
                      <div key={item.part} className="bg-bleu-gris-clair/50 p-3 rounded-lg">
                          <div className="flex justify-between items-center">
                              <p className="font-semibold text-bleu-nuit text-sm">{item.part}</p>
                              <span className="text-sm font-bold text-accent-bleu">Commander: {item.order}</span>
                          </div>
                          <p className="text-xs text-bleu-nuit/70 italic mt-1">Raison : {item.reason}</p>
                          <div className="w-full bg-bleu-gris-clair rounded-full h-2 mt-2">
                              <div className="bg-amber-500 h-2 rounded-full" style={{width: `${(item.stock / (item.stock + item.order)) * 100}%`}}></div>
                          </div>
                          <p className="text-xs text-right text-bleu-nuit/50 mt-1">Stock actuel : {item.stock}</p>
                      </div>
                  ))}
              </div>
          </DashboardCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <DashboardCard title="Zones à Risque Identifiées par l'IA" className="lg:col-span-2">
              <div className="space-y-4">
                  {MOCK_RISK_ZONES.map(zone => (
                      <div key={zone.zone} className="flex items-start p-3 bg-red-500/5 rounded-lg border border-red-500/20">
                          <MapPinIcon className="w-6 h-6 text-red-500 mr-4 mt-1 flex-shrink-0" />
                          <div>
                              <h4 className="font-bold text-red-800">{zone.zone}</h4>
                              <p className="text-sm text-bleu-nuit"><strong>Risque :</strong> {zone.risk}</p>
                              <p className="text-sm text-green-700"><strong>Action Suggérée :</strong> {zone.action}</p>
                          </div>
                      </div>
                  ))}
              </div>
          </DashboardCard>

          <DashboardCard title="Tour de Garde de Cassandra">
            <div className="text-center h-full flex flex-col justify-between">
                <img src={role.avatar} alt="Cassandra" className="w-20 h-20 rounded-full mb-4 border-2 border-accent-bleu self-center" />
                <div>
                  <p className="text-bleu-nuit/80 text-sm mb-4">{role.agent.welcomeMessage}</p>
                  <div className="p-3 bg-red-500/10 rounded-lg border-l-4 border-red-500 text-left">
                    <p className="font-semibold text-red-800 flex items-center"><FireIcon className="w-5 h-5 mr-2" />Alerte Haute Priorité</p>
                    <p className="text-sm text-red-900">Un pic de 41 pannes est prévu dans 3 jours. Une action proactive est requise.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsChatOpen(true)}
                  className="mt-4 w-full bg-bleu-nuit text-white font-display font-semibold py-2.5 px-4 rounded-lg hover:opacity-90 transition">
                      Discuter des stratégies
                </button>
            </div>
          </DashboardCard>
        </div>
      </div>

      {isChatOpen && (
          <div className="fixed inset-0 bg-bleu-nuit/30 backdrop-blur-sm z-30 flex items-center justify-center animate-fadeIn" onClick={() => setIsChatOpen(false)}>
              <div className="w-[90vw] max-w-[600px] h-[80vh] animate-fadeIn" onClick={e => e.stopPropagation()}>
                <ChatInterface role={role} />
              </div>
          </div>
      )}
    </>
  );
};

export default OperationsView;