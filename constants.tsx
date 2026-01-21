import { 
  BrainCircuit, 
  Blocks, 
  Glasses, 
  ShieldCheck, 
  Cpu, 
  Leaf,
  Layers,
  Lock,
  Scale,
  Code2,
  GitBranch,
  Zap,
  Network,
  Fingerprint
} from 'lucide-react';
import { Article, Principle, NewsItem } from './types';

export const PHENOMENA_ARTICLES: Article[] = [
  {
    id: 'gen-ai',
    title: 'IA Générative : Au-delà du Hype',
    category: 'Intelligence Artificielle',
    summary: 'Comment les LLM multimodaux redéfinissent la créativité et la productivité en 2026, transformant les industries créatives en partenaires symbiotiques.',
    icon: BrainCircuit,
    tags: ['IA', 'Productivité', 'Créativité'],
    image: 'https://picsum.photos/800/600?random=1',
    sections: [
      {
        heading: "La fin de l'IA purement analytique",
        body: "En 2026, nous avons franchi un cap décisif. L'intelligence artificielle n'est plus simplement un outil de classement ou de prédiction statistique. Elle est devenue un moteur créatif symbiotique. Les modèles multimodaux de nouvelle génération (GPT-6, Gemini Ultra 3.0) ne se contentent plus de générer du texte ou des images isolés ; ils comprennent le contexte, l'intention et l'émotion avec une nuance quasi-humaine."
      },
      {
        heading: "Le binôme Humain-Machine",
        body: "Le concept de 'remplacement' a laissé place à celui d'augmentation. Dans les studios de design, les cabinets d'architecture et les salles de rédaction, l'IA agit comme un 'stagiaire infatigable et omniscient'. Elle propose des itérations, explore des variantes et optimise les processus fastidieux, laissant aux créateurs humains la direction artistique et la validation éthique."
      },
      {
        heading: "Défis éthiques et régulation",
        body: "Cette puissance s'accompagne de responsabilités immenses. La question de la propriété intellectuelle des œuvres générées, la gestion des deepfakes en temps réel et la consommation énergétique de l'inférence sont les grands chantiers de cette fin de décennie. L'AI Act européen de 2025 a posé les bases, mais la technologie évolue plus vite que la loi."
      }
    ]
  },
  {
    id: 'web3',
    title: 'Web3 & Blockchain : Le Bilan',
    category: 'Architecture Décentralisée',
    summary: 'Analyse critique de la décentralisation. Entre promesses de souveraineté numérique et réalités énergétiques, où en est la blockchain ?',
    icon: Blocks,
    tags: ['Blockchain', 'DeFi', 'Souveraineté'],
    image: 'https://picsum.photos/800/600?random=2',
    sections: [
      {
        heading: "L'hiver crypto a purifié le marché",
        body: "Après l'euphorie spéculative du début des années 2020, le Web3 est entré dans sa phase de maturité industrielle. Les projets 'vapeur' ont disparu, laissant place à des infrastructures robustes. La technologie blockchain s'est effacée derrière les usages : on ne parle plus de 'NFT' mais de certificats numériques, ni de 'Wallet' mais de passeport universel."
      },
      {
        heading: "La Tokenisation des actifs réels (RWA)",
        body: "La véritable révolution n'était pas dans les singes numériques, mais dans la finance traditionnelle. En 2026, 15% des actifs immobiliers mondiaux sont tokenisés. La propriété fractionnée permet une liquidité inédite sur des marchés autrefois figés. Les banques centrales elles-mêmes utilisent des infrastructures DLT pour les règlements interbancaires instantanés."
      },
      {
        heading: "L'enjeu de l'identité souveraine",
        body: "Le login social (Google, Facebook) recule face aux solutions d'identité décentralisée (DID). Les utilisateurs reprennent le contrôle de leurs données via des preuves à divulgation nulle de connaissance (Zero-Knowledge Proofs), prouvant leur majorité ou leur solvabilité sans jamais révéler leur identité réelle."
      }
    ]
  },
  {
    id: 'xr',
    title: 'Réalité Mixte : L\'Interface Ultime',
    category: 'Hardware',
    summary: 'La fusion des mondes physiques et numériques via les nouvelles interfaces spatiales. La fin des écrans traditionnels ?',
    icon: Glasses,
    tags: ['VR', 'AR', 'Spatial Computing'],
    image: 'https://picsum.photos/800/600?random=3',
    sections: [
      {
        heading: "L'ère du Spatial Computing",
        body: "Les écrans rectangles qui nous ont accompagnés pendant 50 ans commencent à s'effacer. Avec l'adoption massive des lunettes de réalité mixte légères, l'interface utilisateur n'est plus confinée à un cadre : elle flotte dans votre salon, s'ancre sur votre bureau ou se superpose à une machine en usine."
      },
      {
        heading: "Au-delà du Gaming",
        body: "Si le jeu vidéo a été le cheval de Troie, c'est l'industrie qui tire aujourd'hui la croissance. La téléassistance chirurgicale, la formation immersive pour les situations dangereuses et le prototypage collaboratif en 3D temps réel sont devenus la norme. La 'présence' à distance a réduit les voyages d'affaires de 30%."
      },
      {
        heading: "Vers l'interface neurale ?",
        body: "Les systèmes de suivi oculaire et gestuel sont matures. La prochaine frontière, déjà en test dans les laboratoires, est l'interface cerveau-machine non invasive. Contrôler un curseur ou dicter un texte par la simple pensée n'est plus de la science-fiction, mais une roadmap technologique à 5 ans."
      }
    ]
  },
  {
    id: 'green-it',
    title: 'Sobriété Numérique & Green IT',
    category: 'Développement Durable',
    summary: 'L\'optimisation du code comme impératif écologique. Réduire l\'empreinte carbone par l\'architecture logicielle.',
    icon: Leaf,
    tags: ['Écologie', 'Optimisation', 'Responsabilité'],
    image: 'https://picsum.photos/800/600?random=4',
    sections: [
      {
        heading: "Le Carbon-Aware Computing",
        body: "Le logiciel n'est plus agnostique à l'énergie. En 2026, les orchestrateurs Kubernetes déplacent automatiquement les charges de travail vers les datacenters alimentés par des énergies renouvelables en temps réel. Une tâche de fond non urgente attendra que le vent souffle au Texas ou que le soleil brille au Sahara pour s'exécuter."
      },
      {
        heading: "La fin du Bloatware",
        body: "L'efficacité du code est redevenue une vertu cardinale, non plus pour la performance brute, mais pour l'efficacité énergétique. Les langages compilés (Rust, C++) regagnent du terrain sur les langages interprétés dans le backend. L'éco-conception web n'est plus une option, mais une contrainte légale pour les services publics."
      },
      {
        heading: "L'économie circulaire du Hardware",
        body: "L'allongement de la durée de vie des terminaux est le levier le plus puissant. La réparabilité (indice 8/10 minimum obligatoire) et la modularité des smartphones et laptops ont cassé le cycle de renouvellement biennal. Le marché du reconditionné pèse désormais plus lourd que le neuf en Europe."
      }
    ]
  }
];

export const PRINCIPLES_LIST: Principle[] = [
  {
    id: 'scalability',
    title: 'Scalabilité & Résilience',
    description: 'Concevoir des systèmes capables de croître sans s\'effondrer. Les patterns d\'architecture distribuée essentiels.',
    complexity: 'Avancé',
    icon: Layers,
    image: 'https://picsum.photos/800/600?random=5',
    sections: [
      {
        heading: "L'art de l'élasticité",
        body: "La scalabilité ne signifie pas seulement gérer plus de trafic, mais le faire de manière fluide et économique. En 2026, l'architecture 'Serverless-First' est la norme. Les systèmes sont conçus pour passer de zéro à des millions de requêtes par seconde grâce à l'auto-scaling granulaire au niveau de la fonction, et non plus seulement du serveur."
      },
      {
        heading: "Résilience par le Chaos",
        body: "Accepter l'échec comme une normalité. Inspiré par le Chaos Engineering, les systèmes modernes intègrent des mécanismes d'auto-guérison (self-healing). Si un microservice échoue, le système se reconfigure dynamiquement pour maintenir le service, dégradant les fonctionnalités non-essentielles plutôt que de crasher totalement."
      },
      {
        heading: "Base de données distribuées",
        body: "Le théorème CAP (Cohérence, Disponibilité, Tolérance au partitionnement) reste valide, mais les nouvelles bases de données NewSQL (comme CockroachDB ou Spanner) repoussent les limites en offrant une cohérence globale avec une disponibilité quasi-totale, rendant la gestion des données distribuées plus accessible."
      }
    ]
  },
  {
    id: 'security',
    title: 'Security by Design',
    description: 'La sécurité n\'est pas une fonctionnalité, c\'est une fondation. Intégration de la cybersécurité dès la première ligne de code.',
    complexity: 'Intermédiaire',
    icon: ShieldCheck,
    image: 'https://picsum.photos/800/600?random=6',
    sections: [
      {
        heading: "Shift Left : La sécurité en amont",
        body: "L'époque où l'on auditait la sécurité à la fin du cycle de développement est révolue. Aujourd'hui, les tests de sécurité statiques (SAST) et dynamiques (DAST) sont intégrés dans le pipeline CI/CD. Chaque commit est scanné pour détecter les vulnérabilités avant même d'être fusionné."
      },
      {
        heading: "Architecture Zero Trust",
        body: "Le périmètre de sécurité n'existe plus. 'Ne jamais faire confiance, toujours vérifier'. Chaque requête, même interne au réseau de l'entreprise, doit être authentifiée, autorisée et chiffrée. L'identité devient le nouveau périmètre de sécurité, remplaçant les pare-feu traditionnels."
      },
      {
        heading: "Cryptographie Post-Quantique",
        body: "Avec la montée en puissance de l'informatique quantique, les algorithmes de chiffrement actuels (RSA) sont menacés. La 'crypto-agilité' permet aux systèmes modernes de basculer vers des algorithmes résistants au quantique (PQC) pour protéger les données à long terme."
      }
    ]
  },
  {
    id: 'ethics',
    title: 'Éthique de l\'IA & Biais',
    description: 'Comprendre et atténuer les biais algorithmiques. La responsabilité des ingénieurs dans les systèmes de décision automatisés.',
    complexity: 'Intermédiaire',
    icon: Scale,
    image: 'https://picsum.photos/800/600?random=7',
    sections: [
      {
        heading: "La boîte noire n'est plus acceptable",
        body: "L'explicabilité (XAI) est devenue une exigence légale pour les systèmes critiques (santé, justice, crédit). Les ingénieurs doivent être capables d'expliquer pourquoi un modèle a pris une décision spécifique, en utilisant des techniques comme les valeurs de Shapley pour visualiser l'influence de chaque variable."
      },
      {
        heading: "Biais des données, Biais du monde",
        body: "Un algorithme n'est aussi neutre que les données qui l'entraînent. La curation des datasets est devenue une discipline à part entière. Des équipes dédiées auditent les données d'entraînement pour identifier et corriger les sous-représentations démographiques avant qu'elles ne se transforment en discrimination algorithmique."
      },
      {
        heading: "Responsabilité Humaine",
        body: "L'éthique ne se code pas, elle se décide. Les frameworks de gouvernance de l'IA imposent désormais une supervision humaine ('human-in-the-loop') pour les décisions à fort impact, garantissant que la technologie reste au service des valeurs humaines fondamentales."
      }
    ]
  },
  {
    id: 'privacy',
    title: 'Privacy & Données',
    description: 'Protection de la vie privée à l\'ère du Big Data. GDPR, Zero-Knowledge Proofs et anonymisation.',
    complexity: 'Basique',
    icon: Lock,
    image: 'https://picsum.photos/800/600?random=8',
    sections: [
      {
        heading: "Privacy by Design",
        body: "La confidentialité est le paramètre par défaut. Les systèmes ne collectent que les données strictement nécessaires ('minimisation') et pour une durée limitée. L'architecture est pensée pour que la compromission d'une base de données ne révèle pas d'informations sensibles en clair."
      },
      {
        heading: "La révolution Zero-Knowledge",
        body: "Les preuves à divulgation nulle de connaissance (ZKP) permettent de prouver une affirmation (ex: 'j'ai plus de 18 ans') sans révéler la donnée sous-jacente (la date de naissance). C'est la clé de voûte de l'identité numérique moderne, permettant l'authentification sans surveillance de masse."
      },
      {
        heading: "Souveraineté des données",
        body: "L'utilisateur reste propriétaire de ses données. Les protocoles comme Solid (de Tim Berners-Lee) gagnent du terrain, permettant de stocker ses données personnelles dans des 'pods' sécurisés que l'on connecte aux applications, plutôt que de laisser les applications aspirer les données dans leurs silos."
      }
    ]
  }
];

export const INNOVATION_NEWS: NewsItem[] = [
  {
    id: 'photonics',
    date: '15 Jan 2026',
    title: 'L\'avènement des processeurs photoniques',
    snippet: 'La vitesse de la lumière s\'invite dans nos serveurs, promettant une efficacité énergétique multipliée par 100.',
    category: 'Hardware',
    source: 'MIT Technology Review',
    image: 'https://picsum.photos/800/600?random=9',
    impactLevel: 'Élevé',
    content: [
      {
        heading: "Une rupture technologique majeure",
        body: "Alors que la loi de Moore s'essouffle, les puces photoniques remplacent les électrons par des photons pour le transfert de données. Les premiers tests en datacenter montrent une réduction de la latence de 90%."
      },
      {
        heading: "L'impact énergétique",
        body: "Le plus grand bénéfice est écologique. Ces processeurs génèrent une fraction de la chaleur des puces traditionnelles, réduisant drastiquement les besoins en refroidissement des infrastructures cloud."
      }
    ]
  },
  {
    id: '6g-standard',
    date: '09 Jan 2026',
    title: 'Standardisation du 6G',
    snippet: 'Les premiers protocoles pour l\'internet tactile à latence nulle viennent d\'être ratifiés par l\'IEEE.',
    category: 'Réseaux',
    source: 'IEEE Spectrum',
    image: 'https://picsum.photos/800/600?random=10',
    impactLevel: 'Moyen',
    content: [
      {
        heading: "L'internet tactile",
        body: "La 6G vise une latence inférieure à 1ms, rendant possible la manipulation d'objets à distance avec un retour haptique instantané. La télé-chirurgie devient réalisable sur des réseaux mobiles."
      },
      {
        heading: "Intégration IA native",
        body: "Pour la première fois, l'architecture réseau intègre l'IA au niveau de la couche physique (PHY) pour optimiser dynamiquement le spectre radio."
      }
    ]
  },
  {
    id: 'self-healing',
    date: '04 Jan 2026',
    title: 'Frameworks auto-réparateurs',
    snippet: 'Les nouvelles librairies JS capables de détecter et corriger leurs propres bugs en runtime.',
    category: 'Software Engineering',
    source: 'GitHub Research',
    image: 'https://picsum.photos/800/600?random=11',
    impactLevel: 'Critique',
    content: [
      {
        heading: "L'autonomie logicielle",
        body: "Ces nouveaux frameworks utilisent des LLM embarqués légers pour analyser les stack traces en temps réel. En cas d'exception, ils peuvent générer un patch, le tester en sandbox et l'appliquer sans interruption de service."
      },
      {
        heading: "La fin de l'astreinte ?",
        body: "Si cette technologie promet de réduire les incidents nocturnes, elle soulève des questions sur la maintenabilité à long terme d'un code qui mute sans intervention humaine."
      }
    ]
  }
];