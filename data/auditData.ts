export const auditData = {
  title: "Audit stratégique agents IA",
  client: "MDS Aurillac (AXenergie – Cantal)",
  sections: [
    {
      id: "problems",
      title: "1. Synthèse des problématiques terrain",
      points: [
        { title: "Rentabilité des déplacements", description: "Dans le Cantal, les distances sont importantes, les interventions doivent impérativement être optimisées pour éviter des allers-retours inutiles, garantir la bonne pièce emportée, et résoudre la panne du premier coup." },
        { title: "Qualification de la demande & diagnostic", description: "Gros besoin d’un pré-diagnostic très efficace, pour rassurer le client dès le premier contact et orienter efficacement l’équipe technique." },
        { title: "Surcharge des opératrices", description: "4 opératrices absorbent jusqu’à 70 appels/jour chacune lors des pics, avec une forte pression (clients mécontents, multiples rappels, job difficile et stressant)." },
        { title: "CRM Figé et non intégré", description: "Outils disparates, non communicants, CRM actuel sans IA, process paperassier, double saisie, faibles synergies entre données historiques, fiches clients, interventions, planning etc." },
        { title: "Communication et relances", description: "Relances manuelles, suivi irrégulier, priorisation difficile, gestion du stress client améliorable." },
        { title: "Perte de savoir métier et expertise", description: "L’expérience des techniciens et opérateurs n’est pas capitalisée ni transmise dans le système pour fluidifier les opérations futures." },
      ],
    },
    {
      id: "vision",
      title: "2. Vision “Agentique” : orchestrer IA et humains",
      points: [
        { title: "Agent IA Multimodal Accueil", description: "Prise en charge initiale, analyse des requêtes, pré-diagnostic, rassurance et collecte des données pour prioriser/répartir efficacement." },
        { title: "Agent Assistant Opératrice", description: "Automatisation des relances, saisie CRM intelligente, tri/parcours des tickets et notifications sur urgences réelles, appui personnalisé à chaque employé." },
        { title: "Agent Planification", description: "Calcul automatique des meilleurs itinéraires & affectation techniciens selon panne, distance, urgences, disponibilités. Suggestion temps, anticipation pièces nécessaires, synchronisation Google Maps." },
        { title: "Agent Facturation/Devis", description: "Automatisation déclenchement devis, factures, transmission juridique, synchronisation avec réglementations et contexte client." },
        { title: "Agent Analyste Historique", description: "Analyse des causes fréquentes de panne, prédiction récurrences, extraction de bonnes pratiques, partage savoir métier entre techniciens." },
      ],
    },
    {
      id: "roi-table",
      title: "3. Table des cas d’usage et ROI potentiel",
      table: {
        headers: ["Pain Point", "Solution Agents IA", "Résultat & Impact"],
        rows: [
          ["Appels entrants massifs", "Prédiagnostic agent IA accueil", "Diminue stress, augmente premier call correct"],
          ["Perte de données", "CRM augmentée IA", "Zéro double saisie, suivi auto-relances, capitalisation savoir métier"],
          ["Planification inefficace", "Agent itinéraire & planning IA", "Réduction km inutiles, rentabilité déplacement ×2"],
          ["Relances et suivi manuels", "Agent relance + facturation", "Automatisation, rappel intelligent, moins d’erreurs"],
          ["Prédiction pannes/pieces", "Agent analyste historique", "Meilleure préparation techniciens, taux de résolution 1er passage ↑"],
          ["Surcharge opératrice", "Dispatch sélectif + Agent IA de support", "Focalisation sur tâches à forte valeur, meilleure qualité vie au travail"],
        ],
      },
    },
    {
      id: "architecture",
      title: "4. Architecture technique et intégration SaaS",
      points: [
        "**Orchestre Agents IA** sur une plateforme SaaS, connectée au CRM existant ou en migration. Orchestra intelligence est un laboratoire de développement de solutions IA sur mesure.",
        "**Modules personnalisés** par métier (Accueil, Opérateur, Technicien, Gestion, Direction).",
        "**Interopérabilité API** avec Google Maps, calendrier, systèmes internes, régulation juridique.",
        "**Interface claire, ergonomique, adaptée basse connexion/usage terrain.**",
        "**Mémoire collective** : construction progressive du capital expertise.",
      ],
    },
    {
        id: "roi-estimation",
        title: "5. Estimation ROI et investissement",
        points: [
            { title: "Gains projetés", value: "20-40%", description: "de temps opératrice économisé" },
            { title: "Résolution 1er coup", value: "30%", description: "d'appels résolus immédiatement" },
            { title: "Économie déplacements", value: "25%", description: "sur les coûts techniciens" },
            { title: "Time to Market", value: "< 8 semaines", description: "pour le premier agent" }
        ]
    },
    {
      id: "success-factors",
      title: "6. Facteurs clés de succès",
      points: [
        "Approche collaborative, feedback terrain constant.",
        "Formation rapide, adoption par opératrices & techniciens.",
        "Evolutivité du SaaS pour extension aux autres agences AXenergies.",
      ],
    },
  ],
  conclusion: {
    title: "Conclusion",
    text: "Cette solution agentique IA, pensée pour le métier chauffage-dépannage du Cantal, apporte une réponse concrète à toutes les frictions terrain et bureaucratie relevées. Elle instrumentalise la valeur humaine et l’intelligence collective pour la structurer numériquement, libérer du temps, et maximiser la rentabilité des interventions sur un territoire difficile.",
  },
};