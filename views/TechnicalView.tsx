import React from 'react';
import type { Role, Job } from '../types';
import ChatInterface from '../components/ChatInterface';
import { MOCK_JOBS, MOCK_TECHNICIANS, MOCK_OPTIMIZED_ROUTE, MOCK_PREDICTIVE_ALERTS, MOCK_AI_SYNTHESIS, RouteIcon, LightBulbIcon, ChartBarIcon } from '../constants';
import GoogleMapComponent from '../components/GoogleMapComponent';
import DashboardCard from '../components/DashboardCard';

interface TechnicalViewProps {
  role: Role;
}

const ItineraryStop: React.FC<{ job: Job; index: number }> = ({ job, index }) => (
    <div className="flex items-center gap-4 py-2">
        <div className="w-6 h-6 bg-bleu-gris-clair text-bleu-nuit rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0">{index + 1}</div>
        <div>
            <p className="font-semibold text-sm text-bleu-nuit">{job.customerName}</p>
            <p className="text-xs text-bleu-nuit/70">{job.address}</p>
        </div>
        <span className={`text-xs font-semibold uppercase px-2 py-0.5 rounded-full ml-auto ${job.priority === 'urgent' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>{job.priority}</span>
    </div>
);

const PredictiveAlert: React.FC<{ alert: typeof MOCK_PREDICTIVE_ALERTS[0] }> = ({ alert }) => (
    <div className="bg-red-500/5 border-l-4 border-red-500 p-3 rounded-r-lg">
        <p className="font-bold text-red-800 text-sm">{alert.customer}</p>
        <p className="text-xs text-bleu-nuit/80 mt-1"><strong className="text-bleu-nuit">Équipement :</strong> {alert.boiler}</p>
        <p className="text-xs text-bleu-nuit/80"><strong className="text-bleu-nuit">Raison :</strong> {alert.reason}</p>
        <p className="text-xs text-green-700 font-medium mt-2"><strong>Action Suggérée :</strong> {alert.action}</p>
    </div>
);

const AiSynthesisItem: React.FC<{ insight: typeof MOCK_AI_SYNTHESIS.insights[0] }> = ({ insight }) => {
    const categoryColors = {
        'Anomalie': 'bg-amber-100 text-amber-800',
        'Performance': 'bg-green-100 text-green-800',
        'Opportunité': 'bg-sky-100 text-sky-800',
    }
    return (
        <div className="flex items-start gap-3 text-sm">
            <span className={`text-xs font-bold py-0.5 px-2 rounded-full ${categoryColors[insight.category]}`}>{insight.category}</span>
            <p className="text-bleu-nuit/80">{insight.text}</p>
        </div>
    );
};


const TechnicalView: React.FC<TechnicalViewProps> = ({ role }) => {
  const optimizedRouteJobs = MOCK_OPTIMIZED_ROUTE.jobIds
    .map(id => MOCK_JOBS.find(job => job.id === id))
    .filter((job): job is Job => job !== undefined);
  const technicianOnTour = MOCK_TECHNICIANS.find(tech => tech.id === MOCK_OPTIMIZED_ROUTE.technicianId);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 h-full">
      
      {/* Colonne principale : Carte et Itinéraire */}
      <div className="xl:col-span-3 h-full flex flex-col gap-6">
        
        <DashboardCard title={`Tournée de ${technicianOnTour?.name}`} className="flex-shrink-0">
          <div className="flex items-center gap-3 mb-3">
            {technicianOnTour && <img src={technicianOnTour.avatar} alt={technicianOnTour.name} className="w-10 h-10 rounded-full" />}
            <p className="text-sm text-green-600 font-semibold">Gain de temps estimé : 45 min</p>
          </div>
          <div className="space-y-1 border-t border-bleu-gris-clair pt-2">
            {optimizedRouteJobs.map((job, index) => <ItineraryStop key={job.id} job={job} index={index} />)}
          </div>
        </DashboardCard>
        
        <DashboardCard title="Carte en Direct" className="flex-1 flex flex-col p-0">
            <div className="flex-1">
                <GoogleMapComponent 
                    technicians={technicianOnTour ? [technicianOnTour] : []} 
                    jobs={optimizedRouteJobs}
                    route={optimizedRouteJobs}
                />
            </div>
        </DashboardCard>

      </div>

      {/* Colonne latérale : Intelligence & Chat */}
      <div className="xl:col-span-2 h-full flex flex-col gap-6">
          <DashboardCard title="Alertes de Maintenance Prédictive" className="flex-shrink-0">
            <div className="space-y-3">
              {MOCK_PREDICTIVE_ALERTS.map((alert, index) => <PredictiveAlert key={index} alert={alert} />)}
            </div>
          </DashboardCard>
          
          <DashboardCard title={MOCK_AI_SYNTHESIS.title} className="flex-shrink-0">
            <div className="space-y-3">
              {MOCK_AI_SYNTHESIS.insights.map((insight, index) => <AiSynthesisItem key={index} insight={insight} />)}
            </div>
          </DashboardCard>

          <div className="flex-1 min-h-[400px]">
             <ChatInterface role={role} />
          </div>
      </div>

    </div>
  );
};

export default TechnicalView;