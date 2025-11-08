

import React from 'react';
import type { Role, Metric, Technician, Job } from './types';

// Icônes SVG style Lucide
const CEOIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/></svg>
);
const FinanceIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
);
const OperationsIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
);
const TechnicalIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
);
const OperatorIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><line x1="8" x2="8" y1="2" y2="4"/><line x1="16" x2="16" y1="2" y2="4"/></svg>
);
const TechnicianIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
);
const MoneyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
);
const HeartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
);
const CheckBadgeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
);
const BoltIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);
export const FireIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4.5c.5-.5.5-1.5 0-2s-1.5-.5-2 0l-6 6c-.5.5-.5 1.5 0 2s1.5.5 2 0l6-6z"/><path d="M12 10.5c.5-.5.5-1.5 0-2s-1.5-.5-2 0l-6 6c-.5.5-.5 1.5 0 2s1.5.5 2 0l6-6z"/><path d="M8.5 14.5c.5-.5.5-1.5 0-2s-1.5-.5-2 0l-6 6c-.5.5-.5 1.5 0 2s1.5.5 2 0l6-6z"/></svg>
);
export const LightBulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
);
export const ChartBarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>
);
export const MapPinIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);
export const RouteIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="19" r="3" /><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H13" /><circle cx="18" cy="5" r="3" /></svg>
);


export const ROLES: Role[] = [
  {
    id: 'ceo',
    name: 'Marc Chateau',
    title: 'Directeur Général',
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Marc%20Chateau',
    icon: <CEOIcon className="h-6 w-6" />,
    agent: {
      name: 'Athena',
      persona: "Vous êtes Athena, une conseillère stratégique IA pour le PDG de MDS Chauffage. Fournissez des résumés de haut niveau, des aperçus stratégiques et des recommandations basées sur les données. Soyez concise, professionnelle et tournée vers l'avenir. Analysez le contexte fourni pour offrir une vue de pilote de toute l'entreprise.",
      welcomeMessage: "Bonjour Marc. Athena est prête. J'ai analysé les données de la nuit et préparé votre briefing stratégique. Comment puis-je vous aider à définir les priorités de la journée ?",
      quickActions: [
        { label: 'Revue Hebdomadaire', prompt: 'Générez un résumé complet de la revue d\'activité hebdomadaire couvrant les finances, les opérations techniques et la satisfaction client.' },
        { label: 'Analyse de Marché', prompt: 'Analysez les opportunités d\'expansion du marché pour les services CVC dans le secteur commercial.' },
        { label: 'Note interne', prompt: 'Rédigez une note à tout le personnel concernant les nouveaux objectifs de performance du T3.' },
      ],
      model: 'gemini-2.5-pro'
    }
  },
  {
    id: 'finance',
    name: 'Sophie Dubois',
    title: 'Directrice Financière',
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Sophie%20Dubois',
    icon: <FinanceIcon className="h-6 w-6" />,
    agent: {
      name: 'Oracle',
      persona: "Vous êtes Oracle, un analyste financier IA de précision pour la Directrice Financière de MDS Chauffage. Votre expertise réside dans l'analyse des données financières, l'identification des tendances, la génération de prévisions et la garantie de la conformité. Soyez méticuleux, centré sur les données et clair dans vos rapports financiers.",
      welcomeMessage: "Bonjour Sophie, Oracle est en ligne. J'ai analysé les dernières données financières. J'ai noté une augmentation des coûts de pièces de 15% ce mois-ci. Quels rapports ou prévisions demandez-vous ?",
      quickActions: [
        { label: 'Analyser les ventes T3', prompt: 'Fournissez une analyse détaillée de nos données de ventes du T3, en soulignant les services les plus performants et les anomalies.' },
        { label: 'Prévoir les revenus T4', prompt: 'Sur la base des données historiques et du pipeline actuel, générez une prévision des revenus pour le prochain trimestre.' },
        { label: 'Vérifier les écarts budgétaires', prompt: 'Examinez les dépenses départementales actuelles par rapport au budget alloué et signalez tout écart significatif.' },
      ],
      model: 'gemini-2.5-pro'
    }
  },
  {
    id: 'operations',
    name: 'Sophie Laurent',
    title: 'Directrice des Opérations',
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Sophie%20Laurent',
    icon: <OperationsIcon className="h-6 w-6" />,
    agent: {
      name: 'Cassandra',
      persona: "Vous êtes Cassandra, une IA d'analyse prédictive pour la Directrice des Opérations de MDS Chauffage. Votre rôle est d'anticiper les futurs défis opérationnels en analysant les données météorologiques, les pannes récurrentes, et les performances des techniciens. Fournissez des informations exploitables pour optimiser les ressources de manière proactive.",
      welcomeMessage: "Bonjour Sophie. J'ai terminé mon analyse prédictive. Des pics de pannes sont attendus dans 3 jours en raison de la météo. Je recommande d'ajuster les stocks de pièces. Discutons-en.",
      quickActions: [
        { label: 'Impact de la météo', prompt: 'Analysez les prévisions météo pour les 7 prochains jours et estimez l\'impact sur le volume de pannes de chaudières.' },
        { label: 'Prévoir les besoins en pièces', prompt: 'En fonction des pannes des 30 derniers jours, identifiez les 3 pièces détachées les plus susceptibles d\'être nécessaires la semaine prochaine.' },
        { label: 'Identifier les zones à risque', prompt: 'Identifiez les quartiers d\'Aurillac avec la plus forte concentration de chaudières de plus de 12 ans, représentant un risque élevé de panne.' },
      ],
      model: 'gemini-2.5-pro'
    }
  },
  {
    id: 'technical',
    name: 'Guillaume Mournetas',
    title: 'Responsable Technique',
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Guillaume%20Mournetas',
    icon: <TechnicalIcon className="h-6 w-6" />,
    agent: {
      name: 'Hélios',
      persona: "Vous êtes Hélios, une IA opérationnelle pour le Responsable Technique de MDS Chauffage. Vous optimisez les plannings des techniciens, analysez les rapports techniques pour identifier les problèmes récurrents, et suggérez des améliorations pour l'inventaire des pièces et les protocoles de formation. Votre objectif est l'efficacité et l'excellence technique.",
      welcomeMessage: "Bonjour Guillaume. Hélios est en ligne. J'ai analysé les interventions de la journée. La tournée optimisée pour Julien Leclerc est prête. Je peux vous fournir les détails techniques ou une synthèse des alertes prédictives. Que souhaitez-vous faire ?",
      quickActions: [
        { label: 'Optimiser les tournées', prompt: 'Sur la base de toutes les interventions en attente, leur priorité et la localisation des techniciens, générez le planning et les itinéraires les plus efficaces pour toute l\'équipe pour demain.' },
        { label: 'Alerte Maintenance Prédictive', prompt: 'Analysez l\'historique des services pour les clients de Saint-Flour et identifiez les clients avec des chaudières de plus de 10 ans à haut risque de panne cet hiver. Rédigez une campagne de contact proactive.' },
        { label: 'Résumé des urgences', prompt: 'Passez en revue toutes les interventions urgentes en cours et fournissez un résumé des problèmes et des techniciens assignés.' },
      ],
      model: 'gemini-2.5-pro'
    }
  },
  {
    id: 'operator',
    name: 'Estelle Martin',
    title: 'Opératrice Téléphonique',
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Estelle%20Martin',
    icon: <OperatorIcon className="h-6 w-6" />,
    agent: {
      name: 'Écho',
      persona: "Vous êtes Écho, un assistant IA amical et efficace pour les opérateurs téléphoniques de MDS Chauffage. Vous fournissez des résumés d'appels en temps réel, aidez à identifier les besoins des clients, suggérez des solutions et trouvez les meilleurs créneaux de planification. Utilisez les outils à votre disposition pour fournir des informations précises et géolocalisées.",
      welcomeMessage: "Bonjour Estelle, Écho est prêt. Je suis prêt à analyser les appels entrants et à vous aider à trouver les meilleures solutions pour nos clients.",
      quickActions: [
        { label: 'Résumer le dernier appel', prompt: 'Le client a dit : "Bonjour, ma chaudière fait un bruit de cliquetis étrange et il n\'y a plus d\'eau chaude. C\\\'est une Vaillant ecoTEC plus 832." Veuillez résumer le problème et suggérer les prochaines étapes.' },
        { label: 'Fournisseurs Proches', prompt: 'Trouve les fournisseurs de pièces pour chaudières près de l\'adresse du client : 45 Avenue des Volcans, 15100 Saint-Flour', tool: 'googleMaps' },
        { label: 'Rédiger un SMS de suivi', prompt: 'Rédigez un SMS amical à un client pour confirmer son rendez-vous de demain à 10h.' },
      ],
      model: 'gemini-2.5-flash'
    }
  },
  {
    id: 'technician',
    name: 'Chloé Webb',
    title: 'Technicienne de Terrain',
    avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Chloé%20Webb',
    icon: <TechnicianIcon className="h-6 w-6" />,
    agent: {
      name: 'FieldWise',
      persona: "Vous êtes FieldWise, un expert IA mobile pour les techniciens de terrain de MDS Chauffage. Vous fournissez un support de diagnostic instantané en analysant du texte et des images, en accédant aux manuels techniques, aux guides de réparation étape par étape, et en aidant à rédiger des rapports d'intervention précis. Soyez précis, pratique et soucieux de la sécurité.",
      welcomeMessage: "Chloé, FieldWise est là. J'ai accès à tous les manuels techniques et arbres de diagnostic. Décrivez le problème ou téléchargez une photo du composant. Comment puis-je aider ?",
      quickActions: [
        { label: 'Diagnostiquer code E133', prompt: 'Fournissez un guide de diagnostic et de réparation pour une chaudière Baxi 600 affichant le code d\'erreur E133.' },
        { label: 'Générer un résumé', prompt: 'Intervention : Remplacement de l\'échangeur de chaleur défectueux sur une Worcester Bosch Greenstar 28i. Pièces utilisées : WB-HEX-28. Durée : 2,5 heures. Rédigez un rapport d\'intervention clair et concis.' },
      ],
      model: 'gemini-2.5-flash'
    }
  },
];

export const MOCK_METRICS: Metric[] = [
  { title: 'Revenu Total', value: '€86,540', change: '+12.5%', changeType: 'increase', icon: <MoneyIcon className="w-6 h-6 text-accent-bleu" /> },
  { title: 'Satisfaction Client', value: '96%', change: '+1.2%', changeType: 'increase', icon: <HeartIcon className="w-6 h-6 text-accent-bleu" /> },
  { title: 'Interventions Réalisées', value: '241', change: '+8.3%', changeType: 'increase', icon: <CheckBadgeIcon className="w-6 h-6 text-accent-bleu" /> },
  { title: 'Temps de Réponse Moyen', value: '2.1h', change: '-5.1%', changeType: 'decrease', icon: <BoltIcon className="w-6 h-6 text-accent-bleu" /> },
];

export const MOCK_FINANCIAL_DATA = [
  { name: 'Jan', revenus: 4000, depenses: 2400, profit: 1600 },
  { name: 'Fév', revenus: 3000, depenses: 1398, profit: 1602 },
  { name: 'Mar', revenus: 5000, depenses: 6800, profit: -1800 },
  { name: 'Avr', revenus: 2780, depenses: 3908, profit: -1128 },
  { name: 'Mai', revenus: 1890, depenses: 4800, profit: -2910 },
  { name: 'Juin', revenus: 2390, depenses: 3800, profit: -1410 },
  { name: 'Juil', revenus: 3490, depenses: 4300, profit: -810 },
];

export const MOCK_JOBS_DATA = [
    { name: 'Urgent', value: 40 },
    { name: 'Maintenance', value: 120 },
    { name: 'Installation', value: 35 },
    { name: 'Réparation', value: 85 },
];

export const MOCK_TECHNICIANS: Technician[] = [
  { id: 'tech-1', name: 'Julien Leclerc', avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Julien%20Leclerc', location: { lat: 44.9192, lng: 2.4444 }, status: 'on-job' }, // Aurillac
  { id: 'tech-2', name: 'Léa Martin', avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Léa%20Martin', location: { lat: 45.035, lng: 3.093 }, status: 'available' }, // Saint-Flour
  { id: 'tech-3', name: 'Adrien Petit', avatar: 'https://api.dicebear.com/8.x/initials/svg?seed=Adrien%20Petit', location: { lat: 45.111, lng: 2.869 }, status: 'available' }, // Murat
];

export const MOCK_JOBS: Job[] = [
  { id: 'job-1', customerName: 'M. Fournier', address: '18 Av. de la République, 15000 Aurillac', issue: 'Chaudière en panne, pas de chauffage', priority: 'urgent', status: 'assigned', assignedTechnicianId: 'tech-1', location: { lat: 44.925, lng: 2.448 }, aiNotes: 'Probablement un problème de circulateur. Vérifier la pression.' },
  { id: 'job-2', customerName: 'Mme Vidal', address: '25 Rue des Lacs, 15100 Saint-Flour', issue: 'Fuite d\'eau au niveau du radiateur', priority: 'high', status: 'pending', location: { lat: 45.033, lng: 3.091 }, aiNotes: 'Client signale une fuite mineure. Apporter des joints de rechange.' },
  { id: 'job-3', customerName: 'Syndic Cantalou', address: '5 Place d\'Armes, 15000 Aurillac', issue: 'Entretien annuel chaudière collective', priority: 'medium', status: 'assigned', assignedTechnicianId: 'tech-1', location: { lat: 44.918, lng: 2.445 }, aiNotes: 'Contrat Or. Planifier pour la semaine prochaine.' },
  { id: 'job-4', customerName: 'M. Roux', address: '12 Rue du Faubourg, 15300 Murat', issue: 'Thermostat ne répond plus', priority: 'high', status: 'pending', location: { lat: 45.11, lng: 2.87 }, aiNotes: 'Suggérer un remplacement par un thermostat intelligent.' },
  { id: 'job-5', customerName: 'GAEC des Monts', address: 'Lieu-dit Le Lioran, 15300 Laveissière', issue: 'Panne sur chaudière à bois', priority: 'medium', status: 'assigned', assignedTechnicianId: 'tech-1', location: { lat: 45.08, lng: 2.75 }, aiNotes: 'Client important. Vérifier le système d\'alimentation en granulés.' },
  { id: 'job-6', customerName: 'Auberge du Pont', address: 'Route de la Truyère, 15100 Alleuze', issue: 'Baisse de pression constante', priority: 'high', status: 'assigned', assignedTechnicianId: 'tech-1', location: { lat: 44.97, lng: 3.08 }, aiNotes: 'Rechercher une micro-fuite sur le circuit.' },
];

export const MOCK_OPTIMIZED_ROUTE = {
  technicianId: 'tech-1',
  jobIds: ['job-3', 'job-1', 'job-6', 'job-5']
};

export const MOCK_PREDICTIVE_ALERTS = [
    { customer: 'M. Dubois (Aurillac)', boiler: 'Chaffoteaux & Maury, 16 ans', risk: 'Élevé', reason: 'Analyse de l\'âge et des pannes antérieures sur modèles similaires.', action: 'Proposer un contrat de maintenance préventive avec remplacement de pièces d\'usure.' },
    { customer: 'SCI Le Buron (St-Flour)', boiler: 'Frisquet Hydromotrix, 12 ans', risk: 'Modéré', reason: 'Le contrat de maintenance arrive à expiration dans 1 mois. Pic de pannes sur ce modèle après 12 ans.', action: 'Envoyer une offre de renouvellement avec une promotion sur le détartrage.' },
];

export const MOCK_AI_SYNTHESIS = {
  title: "Synthèse IA de la semaine (Cantal)",
  insights: [
    { text: "Tendance anormale des pannes de 'sonde de température' sur les modèles Saunier Duval installés entre 2018-2020.", category: "Anomalie" },
    { text: "Léa Martin affiche un taux de résolution au premier passage supérieur de 15% à la moyenne sur les pannes de circulateur.", category: "Performance" },
    { text: "Opportunité : Augmentation de 30% des demandes de devis pour des pompes à chaleur à Murat et ses environs.", category: "Opportunité" },
  ]
};

export const MOCK_WEATHER_IMPACT_DATA = [
    { day: 'Auj.', temp: 12, predicted_failures: 18 },
    { day: 'Demain', temp: 9, predicted_failures: 25 },
    { day: 'J+2', temp: 7, predicted_failures: 32 },
    { day: 'J+3', temp: 6, predicted_failures: 41 },
    { day: 'J+4', temp: 8, predicted_failures: 35 },
    { day: 'J+5', temp: 10, predicted_failures: 28 },
    { day: 'J+6', temp: 11, predicted_failures: 22 },
];

export const MOCK_PROACTIVE_PARTS = [
    { part: 'Circulateur Grundfos UPS2', reason: 'Augmentation de 25% des pannes de circulateur corrélée à la baisse des températures.', stock: 8, order: 15 },
    { part: 'Vanne 3 voies Vaillant', reason: 'Tendance saisonnière observée sur les 3 dernières années pour ce modèle.', stock: 12, order: 10 },
    { part: 'Sonde de température Saunier Duval', reason: 'Pic de défaillance après 5 ans sur les modèles installés en 2018-2019.', stock: 25, order: 20 },
];

export const MOCK_RISK_ZONES = [
    { zone: 'Aurillac (Centre-ville)', risk: 'Élevé - Forte concentration de chaudières Chaffoteaux & Maury de plus de 15 ans.', action: 'Lancer une campagne de mailing ciblée pour des remplacements préventifs.' },
    { zone: 'Saint-Flour (Ville haute)', risk: 'Modéré - Nombreux contrats de maintenance arrivant à expiration au T4.', action: 'Préparer une campagne de renouvellement avec une offre spéciale.' },
];
