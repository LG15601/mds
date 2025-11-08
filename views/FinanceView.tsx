
import React from 'react';
import type { Role } from '../types';
import ChatInterface from '../components/ChatInterface';
import DashboardCard from '../components/DashboardCard';
import InsightCard from '../components/InsightCard';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { MOCK_FINANCIAL_DATA, LightBulbIcon, ChartBarIcon, FireIcon } from '../constants';


interface FinanceViewProps {
  role: Role;
}

const FinanceView: React.FC<FinanceViewProps> = ({ role }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        <div className="lg:col-span-2 space-y-6">
            <DashboardCard title="Performance Financière (Profitabilité)">
                <ResponsiveContainer width="100%" height={280}>
                     <BarChart data={MOCK_FINANCIAL_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }} barSize={20}>
                        <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                        <YAxis stroke="#6b7280" fontSize={12} />
                        <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', border: '1px solid #DDE3EE', color: '#1B1F3B', borderRadius: '0.5rem' }} />
                        <Legend wrapperStyle={{ fontSize: '0.875rem' }} />
                        <Bar dataKey="revenus" fill="#1B1F3B" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="depenses" fill="#8A9FD1" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="profit" fill="#5073FF" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </DashboardCard>
            <DashboardCard title="Aperçus Financiers d'Oracle">
                <div className="space-y-4">
                     <InsightCard icon={<FireIcon className="w-5 h-5 text-red-500"/>} title="Alerte Coûts" text="Les coûts des pièces pour les chaudières 'Vaillant' ont augmenté de 22% ce trimestre. Négocier avec les fournisseurs est recommandé." confidence="low"/>
                     <InsightCard icon={<ChartBarIcon className="w-5 h-5 text-green-500"/>} title="Tendance de Rentabilité" text="Les contrats de maintenance annuels ont une marge bénéficiaire 35% plus élevée que les réparations uniques." confidence="high" />
                     <InsightCard icon={<LightBulbIcon className="w-5 h-5 text-amber-500"/>} title="Opportunité de Revenus" text="Le temps moyen entre les entretiens est de 18 mois. Lancer une campagne pour des contrats annuels pourrait augmenter les revenus récurrents de 15%." confidence="medium"/>
                </div>
            </DashboardCard>
        </div>
        <div className="lg:col-span-1 h-full min-h-[600px] lg:min-h-0">
            <ChatInterface role={role} />
        </div>
    </div>
  );
};

export default FinanceView;