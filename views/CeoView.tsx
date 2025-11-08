import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell, Sector } from 'recharts';
import type { Role, Metric } from '../types';
import { MOCK_METRICS, MOCK_FINANCIAL_DATA, MOCK_JOBS_DATA, LightBulbIcon, ChartBarIcon, FireIcon } from '../constants';
import DashboardCard from '../components/DashboardCard';
import { generateText } from '../services/geminiService';
import LoadingSpinner from '../components/LoadingSpinner';
import InsightCard from '../components/InsightCard';

interface CeoViewProps {
  role: Role;
}

const MetricCard: React.FC<{ metric: Metric }> = ({ metric }) => (
  <DashboardCard className="p-0">
    <div className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-bleu-nuit/70">{metric.title}</p>
        <div className="bg-bleu-gris-clair/60 p-2 rounded-full">
            {metric.icon}
        </div>
      </div>
      <div className="mt-2">
        <p className="text-3xl font-bold text-bleu-nuit font-display">{metric.value}</p>
        <span className={`flex items-center text-sm font-semibold ${metric.changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
          {metric.change}
          {metric.changeType === 'increase' ? '▲' : '▼'}
        </span>
      </div>
    </div>
  </DashboardCard>
);


const CeoView: React.FC<CeoViewProps> = ({ role }) => {
  const [briefing, setBriefing] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const PIE_COLORS = ['#1B1F3B', '#5073FF', '#8A9FD1', '#DDE3EE'];

  const handleGenerateBriefing = async () => {
    setIsLoading(true);
    setBriefing('');
    const prompt = `Sur la base des données suivantes, générez un briefing stratégique pour moi, le PDG.
    Indicateurs: ${JSON.stringify(MOCK_METRICS)}.
    Finances: ${JSON.stringify(MOCK_FINANCIAL_DATA)}.
    Distribution des interventions: ${JSON.stringify(MOCK_JOBS_DATA)}.
    Soyez concis et mettez en évidence les domaines clés nécessitant une attention particulière. Formatez votre réponse en un court paragraphe.`;
    
    const response = await generateText({ prompt, persona: role.agent.persona, model: role.agent.model });
    setBriefing(response);
    setIsLoading(false);
  };

  useEffect(() => {
    handleGenerateBriefing();
  }, [role]);
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_METRICS.map(metric => <MetricCard key={metric.title} metric={metric} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <DashboardCard title="Briefing Stratégique d'Athena" className="lg:col-span-3 border-accent-bleu/30 p-0" titleClassName="px-6 pt-5">
            <div className="flex flex-col h-full">
              <div className="px-6">
                <p className="text-bleu-nuit/70 text-sm mb-4">{role.agent.welcomeMessage}</p>
                <div className="flex-1 p-4 bg-bleu-gris-clair/50 rounded-lg min-h-[150px] flex items-center justify-center border border-bleu-gris-clair">
                    {isLoading && <LoadingSpinner />}
                    {briefing && <p className="text-sm whitespace-pre-wrap text-bleu-nuit">{briefing}</p>}
                </div>
              </div>
              <div className="p-6 mt-auto">
                <button 
                    onClick={handleGenerateBriefing}
                    disabled={isLoading}
                    className="w-full bg-bleu-nuit text-white font-display font-semibold py-2.5 px-4 rounded-lg hover:opacity-90 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isLoading ? <LoadingSpinner /> : "Rafraîchir le Briefing"}
                </button>
              </div>
            </div>
        </DashboardCard>
        
        <DashboardCard title="Aperçus de l'IA" className="lg:col-span-2 p-0" titleClassName="px-6 pt-5">
            <div className="space-y-4 p-6 pt-0">
                <InsightCard icon={<FireIcon className="w-5 h-5 text-red-500"/>} title="Tendance Émergente" text="Augmentation des codes d'erreur 'E133' sur les chaudières Baxi à Paris 15e. Suggère un potentiel défaut de lot." confidence="low" />
                <InsightCard icon={<LightBulbIcon className="w-5 h-5 text-amber-500"/>} title="Nouvelle Opportunité" text="Forte densité de chaudières vieillissantes dans le 16e arr. Une campagne de maintenance proactive pourrait générer des revenus importants." confidence="medium" />
                <InsightCard icon={<ChartBarIcon className="w-5 h-5 text-green-500"/>} title="Note d'Efficacité" text="Les temps de trajet des techniciens sont 15% plus élevés le mardi. Recommander une revue d'optimisation des itinéraires avec Hélios." confidence="high" />
            </div>
        </DashboardCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashboardCard title="Revenus vs. Dépenses" className="lg:col-span-2">
            <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={MOCK_FINANCIAL_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1B1F3B" stopOpacity={0.7}/>
                        <stop offset="95%" stopColor="#1B1F3B" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#9ca3af" stopOpacity={0.7}/>
                        <stop offset="95%" stopColor="#9ca3af" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                    <YAxis stroke="#6b7280" fontSize={12} />
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', border: '1px solid #DDE3EE', color: '#1B1F3B', borderRadius: '0.5rem' }} />
                    <Legend wrapperStyle={{ fontSize: '0.875rem' }} />
                    <Area type="monotone" dataKey="revenus" stroke="#1B1F3B" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                    <Area type="monotone" dataKey="depenses" stroke="#6b7280" strokeWidth={2} fillOpacity={1} fill="url(#colorExpenses)" />
                </AreaChart>
            </ResponsiveContainer>
        </DashboardCard>

        <DashboardCard title="Répartition par Type d'Intervention">
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie data={MOCK_JOBS_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={110} innerRadius={70} paddingAngle={3} labelLine={false} label={({name, percent}) => Number.isFinite(percent) ? `${(percent * 100).toFixed(0)}%` : ''}>
                        {MOCK_JOBS_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} stroke={PIE_COLORS[index % PIE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', border: '1px solid #DDE3EE', color: '#1B1F3B', borderRadius: '0.5rem' }} />
                     <Legend wrapperStyle={{ fontSize: '0.875rem' }} />
                </PieChart>
            </ResponsiveContainer>
        </DashboardCard>
      </div>
    </div>
  );
};

export default CeoView;