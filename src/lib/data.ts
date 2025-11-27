export type Project = {
  id: string;
  name: string;
  description: string;
  logo: string; // Corresponds to placeholder image ID
  type: 'Web' | 'Mobile' | 'API';
  lastRun: {
    status: 'Succès' | 'Échec' | 'En cours';
    date: string;
  };
  scenarioCount: number;
};

export const mockProjects: Project[] = [
  {
    id: 'p1',
    name: 'Projet Phoenix',
    description: 'Plateforme e-commerce pour la vente de vêtements.',
    logo: 'project-logo-1',
    type: 'Web',
    lastRun: {
      status: 'Succès',
      date: '2024-07-20T10:30:00Z',
    },
    scenarioCount: 42,
  },
  {
    id: 'p2',
    name: 'Application Mobile Cygnus',
    description: 'Application de suivi de fitness et de bien-être.',
    logo: 'project-logo-2',
    type: 'Mobile',
    lastRun: {
      status: 'Échec',
      date: '2024-07-19T18:00:00Z',
    },
    scenarioCount: 15,
  },
  {
    id: 'p3',
    name: 'API Orion',
    description: 'Backend pour la gestion des utilisateurs et des données.',
    logo: 'project-logo-3',
    type: 'API',
    lastRun: {
      status: 'Succès',
      date: '2024-07-21T02:15:00Z',
    },
    scenarioCount: 89,
  },
  {
    id: 'p4',
    name: 'Portail Andromeda',
    description: 'Portail client pour les services financiers.',
    logo: 'project-logo-4',
    type: 'Web',
    lastRun: {
      status: 'En cours',
      date: '2024-07-21T09:00:00Z',
    },
    scenarioCount: 23,
  },
  {
    id: 'p5',
    name: 'Projet Vega',
    description: 'Outil de reporting et de visualisation de données.',
    logo: 'project-logo-5',
    type: 'Web',
    lastRun: {
      status: 'Succès',
      date: '2024-07-18T14:45:00Z',
    },
    scenarioCount: 5,
  },
  {
    id: 'p6',
    name: 'API Lyra',
    description: 'Services internes de micro-transactions.',
    logo: 'project-logo-6',
    type: 'API',
    lastRun: {
      status: 'Succès',
      date: '2024-07-21T11:00:00Z',
    },
    scenarioCount: 112,
  },
];
