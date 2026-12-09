import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// French translations
const fr = {
  nav: {
    home: "Accueil",
    realisations: "Réalisations",
    services: "Services",
    services_it: "Informatique & Télécoms",
    services_it_desc: "Réseaux, serveurs, cybersécurité, logiciels et IoT",
    services_btp: "Bâtiments & Travaux Publics",
    services_btp_desc: "Architecture, construction, génie civil et suivi de chantier",
    wifi: "Wifi Zone",
    contact: "Contact"
  },
  home: {
    title1: "L'excellence",
    title2: "technologique",
    title3: "à votre service",
    desc: "Heavenly Technologies propulse votre entreprise dans la nouvelle ère numérique. Expertise de pointe en cybersécurité, réseaux haute performance, et solutions IoT sur mesure.",
    btn_services: "Nos Services",
    btn_realisations: "Sur le Terrain",
    btn_contact: "Nous Contacter"
  },
  services: {
    title1: "Nos",
    title2: "Services",
    desc: "Deux pôles d'expertise complémentaires — ingénierie informatique et bâtiments & travaux publics — pour concevoir, équiper et sécuriser durablement vos projets.",
    poles: {
      it: "Informatique & Télécoms",
      btp: "Bâtiments & Travaux Publics"
    },
    it_kicker: "Pôle Ingénierie Numérique",
    it_heading: "Infrastructures réseaux, sécurité & solutions logicielles",
    it_desc: "Des solutions technologiques complètes pour répondre aux défis numériques d'aujourd'hui et anticiper ceux de demain.",
    learn_more: "En savoir plus",
    items: {
      network: { title: "Réseaux et Sécurité informatique", desc: "Conception, déploiement et sécurisation d'infrastructures réseaux complexes pour garantir fluidité et protection de vos données." },
      server: { title: "Configuration et administration serveurs", desc: "Mise en place de serveurs robustes, maintenance proactive et optimisation des performances pour vos applications critiques." },
      security: { title: "Audit et Cybersécurité", desc: "Évaluation complète de votre posture de sécurité, tests d'intrusion et implémentation de protocoles de défense avancés." },
      software: { title: "Conception de Logiciels", desc: "Développement d'applications web, mobiles et métiers sur mesure, adaptées à vos processus et objectifs de croissance." },
      cloud: { title: "Internet des Objets (IoT)", desc: "Connectez votre écosystème matériel avec des solutions logicielles intelligentes pour l'automatisation et l'analyse de données en temps réel." },
      isp: { title: "Fournisseur d'accès Internet", desc: "Connexion très haut débit fiable et garantie pour les entreprises et les particuliers exigeant une disponibilité maximale." },
      training: { title: "Formation et incubation de projets", desc: "Transfert de compétences, formations certifiantes et accompagnement de startups technologiques de l'idée à la réalisation." }
    },
    btp: {
      kicker: "Pôle Bâtiments & Travaux Publics",
      hero_title_1: "Concevoir et bâtir des",
      hero_title_highlight: "infrastructures durables",
      hero_desc: "De l'esquisse architecturale à la livraison clé en main, notre division BTP accompagne particuliers, entreprises et institutions dans la réalisation d'ouvrages fiables, conformes aux normes techniques et maîtrisés en délais comme en budget.",
      hero_cta_quote: "Demander un devis BTP",
      hero_cta_explore: "Découvrir nos métiers",
      hero_whatsapp_msg: "Bonjour Heavenly Technologies, je souhaite discuter d'un projet de Bâtiments et Travaux Publics et obtenir un devis.",
      domains_kicker: "Domaines d'intervention",
      domains_heading: "Cinq métiers intégrés sur toute la chaîne de construction",
      domains_desc: "Une approche coordonnée regroupant études architecturales, exécution gros œuvre, génie civil, réhabilitation et pilotage de chantier.",
      deliverables_label: "Prestations clés",
      domain_cta: "Demander un devis",
      subservices: {
        architecture: {
          title: "Architecture & Études Techniques (2D/3D)",
          summary: "Conception sur mesure de vos ouvrages, modélisation photoréaliste et dossiers d'exécution rigoureux pour sécuriser votre investissement dès la phase d'étude.",
          deliverables: [
            "Esquisses architecturales, plans 2D et rendus 3D réalistes",
            "Notes de calcul béton armé, charpente et dimensionnement structurel",
            "Montage complet des dossiers de permis de bâtir et plans d'exécution",
            "Devis quantitatifs et estimatifs détaillés (DQE) par corps d'état"
          ],
          whatsapp_msg: "Bonjour, je suis intéressé par vos services d'Architecture et Études Techniques 2D/3D. Pourrions-nous en discuter ?"
        },
        building: {
          title: "Construction de Bâtiments (Gros œuvre & Second œuvre)",
          summary: "Réalisation clé en main de bâtiments résidentiels, tertiaires, scolaires et industriels avec un contrôle strict des matériaux, des ferraillages et des finitions.",
          deliverables: [
            "Fondations, élévation béton armé, dalles, maçonnerie et charpente",
            "Villas contemporaines, immeubles R+N, bureaux et bâtiments scolaires",
            "Second œuvre complet : électricité, plomberie, menuiserie, carrelage et peinture",
            "Intégration native des réseaux informatiques, sécurité et énergie solaire"
          ],
          whatsapp_msg: "Bonjour, j'ai un projet de Construction de Bâtiment (gros œuvre / second œuvre) et je souhaiterais un devis."
        },
        civil: {
          title: "Travaux Publics & Génie Civil",
          summary: "Exécution d'infrastructures collectives et d'ouvrages d'art conçus pour résister aux contraintes climatiques et de trafic sur le long terme.",
          deliverables: [
            "Aménagement de voiries, revêtements, pavage et accès lourds",
            "Ouvrages d'art : dalots, ponceaux, murs de soutènement et clôtures techniques",
            "Terrassement général, drainage pluvial, caniveaux et assainissement",
            "Génie civil technique pour pylônes, locaux serveurs et stations solaires"
          ],
          whatsapp_msg: "Bonjour, je souhaite obtenir des informations et un devis pour des Travaux Publics et Génie Civil."
        },
        renovation: {
          title: "Rénovation & Aménagement Intérieur / Extérieur",
          summary: "Transformation, mise aux normes et valorisation de votre patrimoine bâti grâce à des solutions architecturales modernes et fonctionnelles.",
          deliverables: [
            "Réhabilitation structurelle, reprise en sous-œuvre et étanchéité",
            "Modernisation de façades, baies vitrées, faux plafonds et éclairage architectural",
            "Aménagement de bureaux, halls d'accueil, espaces commerciaux et villas",
            "Aménagements extérieurs : cours pavées, terrasses, parkings et espaces verts"
          ],
          whatsapp_msg: "Bonjour, je souhaite faire estimer un projet de Rénovation et Aménagement intérieur ou extérieur."
        },
        supervision: {
          title: "Maîtrise d'Œuvre & Suivi de Chantier",
          summary: "Pilotage indépendant et transparent de vos chantiers pour garantir le respect absolu des plans d'exécution, du calendrier et de l'enveloppe budgétaire.",
          deliverables: [
            "Ordonnancement, pilotage et coordination (OPC) de tous les corps d'état",
            "Contrôle qualité des matériaux, dosages béton et conformité sécurité (HSE)",
            "Rapports d'avancement périodiques avec photos et suivi financier détaillé",
            "Assistance aux opérations de réception provisoire, levée de réserves et livraison"
          ],
          whatsapp_msg: "Bonjour, je recherche un partenaire pour la Maîtrise d'Œuvre et le Suivi de Chantier de mon projet."
        }
      },
      process_kicker: "Méthodologie d'exécution",
      process_heading: "Un processus maîtrisé en cinq étapes",
      process_desc: "Inspirée des standards des grands groupes de construction, notre démarche encadre chaque jalon pour éliminer les imprévus sur le terrain.",
      process_deliverable_label: "Livrable",
      process_steps: {
        study: {
          title: "Étude & Faisabilité",
          desc: "Visite du site, relevés topographiques, analyse des contraintes du terrain et cadrage de vos objectifs techniques et budgétaires.",
          deliverable: "Compte-rendu technique & programme"
        },
        design: {
          title: "Conception & Plans 2D/3D",
          desc: "Production des plans architecturaux, vues 3D et calculs de structure validés avec vous avant tout démarrage de travaux.",
          deliverable: "Dossier plans 2D/3D & notes de calcul"
        },
        costing: {
          title: "Chiffrage & Planification",
          desc: "Établissement d'un devis quantitatif transparent, sélection des matériaux certifiés et calendrier ferme par phase d'intervention.",
          deliverable: "DQE détaillé & planning directeur"
        },
        execution: {
          title: "Exécution & Contrôle Qualité",
          desc: "Déploiement des équipes chantier, coordination des corps d'état, vérifications qualité régulières et points d'avancement partagés.",
          deliverable: "Rapports de chantier & contrôles"
        },
        handover: {
          title: "Réception & Garanties",
          desc: "Inspection finale conjointe, levée des réserves, remise du dossier d'ouvrage exécuté et accompagnement après livraison.",
          deliverable: "Procès-verbal de réception & DOE"
        }
      },
      gallery_kicker: "Références & Projets types",
      gallery_heading: "Galerie de projets modèles",
      gallery_desc: "Aperçu structuré de nos typologies d'intervention. Ces fiches illustratives servent de vitrine modèle en attendant l'intégration de vos prochains chantiers photographiés.",
      gallery_model_tag: "Projet modèle illustratif",
      gallery_view_details: "Voir la fiche technique",
      gallery_empty: "Aucun projet modèle ne correspond à cette catégorie pour le moment.",
      filters: {
        all: "Tous les projets",
        architecture: "Architecture",
        building: "Bâtiment",
        civil: "Travaux Publics",
        renovation: "Rénovation"
      },
      modal: {
        category_label: "Catégorie",
        location_label: "Zone type",
        surface_label: "Envergure",
        duration_label: "Durée indicative",
        mission_label: "Type de mission",
        overview_title: "Présentation du projet modèle",
        highlights_title: "Points techniques & livrables",
        notice: "Modèle de démonstration — remplacez facilement le visuel et les données par votre réalisation réelle.",
        cta_similar: "Discuter d'un projet similaire sur WhatsApp",
        close: "Fermer"
      },
      projects: {
        residence_horizons: {
          category_label: "Bâtiment",
          title: "Immeuble Tertiaire & Résidentiel R+3",
          location: "Zone urbaine · Ouest Cameroun",
          surface: "1 450 m² bâtis",
          duration: "14 mois",
          mission: "Gros œuvre, second œuvre & lots techniques",
          excerpt: "Construction clé en main d'un immeuble mixte associant espaces commerciaux en rez-de-chaussée, bureaux et appartements modernes.",
          description: "Ce projet modèle illustre notre capacité à piloter un immeuble multi-niveaux complet, de la réalisation des fondations profondes jusqu'aux finitions architecturales et au pré-câblage fibre/vidéosurveillance.",
          highlights: [
            "Structure poteaux-poutres en béton armé calculée selon les charges d'exploitation",
            "Façade ventilée avec garde-corps vitrés et brise-soleil architecturaux",
            "Pré-équipement complet en courants faibles, contrôle d'accès et secours solaire",
            "Respect strict du phasage de chantier et contrôle qualité à chaque coulage"
          ]
        },
        villa_belvedere: {
          category_label: "Architecture",
          title: "Étude Architecturale — Villa Contemporaine R+1",
          location: "Secteur résidentiel · Bafoussam",
          surface: "380 m² habitables",
          duration: "6 semaines (études)",
          mission: "Conception 2D/3D, dossier structure & permis",
          excerpt: "Conception bioclimatique d'une résidence familiale moderne privilégiant ventilation naturelle, lumière et optimisation structurelle.",
          description: "Conçue comme référence pour les particuliers exigeants, cette mission d'études complètes fournit des plans d'exécution sans ambiguïté, des rendus 3D fidèles et un chiffrage précis évitant les dépassements.",
          highlights: [
            "Plans de distribution, coupes, façades et maquette 3D photoréaliste",
            "Optimisation de l'orientation solaire et gestion des eaux pluviales",
            "Plans de coffrage, ferraillage et cahier des prescriptions techniques",
            "Estimation budgétaire poste par poste prête pour lancement de chantier"
          ]
        },
        ouvrage_ouest: {
          category_label: "Travaux Publics",
          title: "Aménagement de Voirie & Ouvrage de Franchissement",
          location: "Axe intercommunal · Région de l'Ouest",
          surface: "2,4 km + pont béton",
          duration: "9 mois",
          mission: "Terrassement, génie civil & assainissement",
          excerpt: "Réalisation d'une voie bitumée structurante avec ouvrage de franchissement en béton armé, caniveaux calibrés et dispositifs de sécurité.",
          description: "Modèle d'intervention en génie civil et travaux publics démontrant la maîtrise des terrassements, du dimensionnement hydraulique et de la durabilité des chaussées en zone à forte pluviométrie.",
          highlights: [
            "Terrassement en déblai/remblai avec compactage contrôlé par couches",
            "Ouvrage d'art en béton armé avec culées protégées et glissières de sécurité",
            "Réseau continu de caniveaux bétonnés et exutoires d'eaux pluviales",
            "Signalisation horizontale et verticale conforme aux normes routières"
          ]
        },
        siege_rehabilitation: {
          category_label: "Rénovation",
          title: "Réhabilitation & Aménagement d'un Hall d'Entreprise",
          location: "Centre d'affaires · Bafoussam / Douala",
          surface: "520 m² rénovés",
          duration: "3 mois",
          mission: "Rénovation complète & suivi OPC",
          excerpt: "Modernisation intégrale d'un espace d'accueil institutionnel alliant bois acoustique, béton ciré, éclairage indirect et confort thermique.",
          description: "Ce projet illustre nos interventions de réhabilitation rapide sur site existant, coordonnant démolition sélective, revêtements haut de gamme, climatisation et intégration discrète des équipements IT.",
          highlights: [
            "Habillage mural en tasseaux de bois acoustique et béton architectural lissé",
            "Faux plafonds techniques intégrant éclairage LED ambré et climatisation",
            "Remplacement complet des menuiseries aluminium vitrées haute performance",
            "Planning resserré en site occupé avec propreté de chantier maîtrisée"
          ]
        }
      },
      cta_banner: {
        kicker: "Démarrer votre projet",
        heading: "Vous avez un terrain, des plans ou un projet de réhabilitation ?",
        desc: "Partagez-nous vos besoins directement sur WhatsApp pour planifier une première visite technique ou recevoir une orientation chiffrée.",
        btn_whatsapp: "Demander un devis sur WhatsApp",
        btn_contact: "Accéder au formulaire de contact"
      }
    }
  },
  contact: {
    title: "Contactez-nous",
    desc: "Prêt à transformer votre infrastructure ? Notre équipe d'experts est à votre disposition.",
    form_title: "Envoyez-nous un message",
    name: "Nom Complet",
    email: "Adresse Email",
    subject: "Sujet",
    subj_quote: "Demande de devis",
    subj_support: "Support Technique",
    subj_wifi: "Installation Wifi Zone",
    subj_other: "Autre",
    message: "Message",
    send: "Envoyer le message"
  },
  carousel: {
    section_title: "Sur le terrain",
    more_text_1: "ET BIEN",
    more_text_highlight: "PLUS",
    more_text_2: "ENCORE...",
    agri: {
      title: "ECOLE TECHNIQUE D'AGRICULTURE - DIBOMBARI",
      subtitle: "Installation d'un système de vidéo surveillance solaire complet avec accès distant"
    },
    palace: {
      title: "PALAIS ROYALE DE BAFOUSSAM",
      subtitle: "Installation des cameras pour contrôler les entrée/sortie de la chefferie et son musée"
    },
    schools: {
      title: "ÉTABLISSEMENTS SCOLAIRE",
      subtitle: "Installation des salles informatiques, équipements réseaux et cameras dans plusieurs lycées, collèges et instituts"
    },
    servers: {
      title: "SERVEURS ET RÉSEAUX D'ENTREPRISE",
      subtitle: "Installation des réseaux et serveurs sécurisé sur mesure pour vous"
    },
    internet: {
      title: "INSTALLATION INTERNET HAUT DEBIT",
      subtitle: "Configuration des wifizone (vente de connexion internet) ou usage personnel"
    }
  },
  footer: {
    desc: "Votre partenaire de confiance pour l'innovation numérique et la sécurité des infrastructures.",
    quick_links: "Liens Rapides",
    contact: "Contact"
  }
};

// English translations
const en = {
  nav: {
    home: "Home",
    realisations: "Projects",
    services: "Services",
    services_it: "IT & Telecoms",
    services_it_desc: "Networks, servers, cybersecurity, software and IoT",
    services_btp: "Building & Civil Works",
    services_btp_desc: "Architecture, construction, civil engineering and supervision",
    wifi: "Wifi Zone",
    contact: "Contact"
  },
  home: {
    title1: "Technological",
    title2: "excellence",
    title3: "at your service",
    desc: "Heavenly Technologies propels your business into the new digital era. Cutting-edge expertise in cybersecurity, high-performance networks, and custom IoT solutions.",
    btn_services: "Our Services",
    btn_realisations: "Field Work",
    btn_contact: "Contact Us"
  },
  services: {
    title1: "Our",
    title2: "Services",
    desc: "Two complementary divisions — IT engineering and building & civil works — to design, build, equip, and secure your projects for the long term.",
    poles: {
      it: "IT & Telecoms",
      btp: "Building & Civil Works"
    },
    it_kicker: "Digital Engineering Division",
    it_heading: "Network infrastructures, security & software solutions",
    it_desc: "Comprehensive technological solutions to meet today's digital challenges and anticipate tomorrow's.",
    learn_more: "Learn more",
    items: {
      network: { title: "Network & IT Security", desc: "Design, deployment and security of complex network infrastructures to ensure smooth operation and data protection." },
      server: { title: "Server Configuration & Administration", desc: "Deployment of robust servers, proactive maintenance and performance optimization for your critical applications." },
      security: { title: "Audit & Cybersecurity", desc: "Comprehensive assessment of your security posture, penetration testing and implementation of advanced defense protocols." },
      software: { title: "Software Development", desc: "Development of custom web, mobile and business applications, tailored to your processes and growth objectives." },
      cloud: { title: "Internet of Things (IoT)", desc: "Connect your hardware ecosystem with smart software solutions for automation and real-time data analysis." },
      isp: { title: "Internet Service Provider", desc: "Reliable, high-speed guaranteed connection for businesses and individuals requiring maximum uptime." },
      training: { title: "Training & Project Incubation", desc: "Skills transfer, certifying training and support for tech startups from idea to execution." }
    },
    btp: {
      kicker: "Building & Civil Works Division",
      hero_title_1: "Designing and building",
      hero_title_highlight: "lasting infrastructure",
      hero_desc: "From architectural design to turnkey handover, our construction and civil works division supports private owners, businesses, and institutions with reliable engineering delivered on schedule and on budget.",
      hero_cta_quote: "Request a Construction Quote",
      hero_cta_explore: "Explore our specialties",
      hero_whatsapp_msg: "Hello Heavenly Technologies, I would like to discuss a Building & Civil Works project and request a quote.",
      domains_kicker: "Core Specialties",
      domains_heading: "Five integrated disciplines across the full construction lifecycle",
      domains_desc: "A coordinated model combining architectural studies, structural construction, civil engineering, renovation, and site supervision.",
      deliverables_label: "Key capabilities",
      domain_cta: "Request a quote",
      subservices: {
        architecture: {
          title: "Architecture & Technical Studies (2D/3D)",
          summary: "Bespoke architectural design, photorealistic 3D modeling, and rigorous execution packages to de-risk your investment before breaking ground.",
          deliverables: [
            "Architectural concepts, 2D floor plans, and realistic 3D renders",
            "Reinforced concrete structural calculations and engineering sizing",
            "Complete building permit files and execution drawings",
            "Itemized bills of quantities and cost estimates by trade"
          ],
          whatsapp_msg: "Hello, I am interested in your Architecture & 2D/3D Technical Studies services. Could we discuss my project?"
        },
        building: {
          title: "Building Construction (Structural & Finishing)",
          summary: "Turnkey construction of residential, commercial, educational, and industrial buildings with strict quality control over materials, rebar, and finishes.",
          deliverables: [
            "Foundations, reinforced concrete frames, slabs, masonry, and roofing",
            "Contemporary villas, multi-story buildings, offices, and schools",
            "Full finishing trades: electrical, plumbing, joinery, tiling, and painting",
            "Native integration of IT networks, security systems, and solar backup"
          ],
          whatsapp_msg: "Hello, I have a Building Construction project and would like to request a quote."
        },
        civil: {
          title: "Public Works & Civil Engineering",
          summary: "Execution of public infrastructure and engineering structures built to withstand heavy traffic and demanding climate conditions.",
          deliverables: [
            "Roadway development, asphalt paving, cobblestones, and heavy accessways",
            "Civil structures: box culverts, small bridges, retaining walls, and technical enclosures",
            "General earthworks, stormwater drainage, channels, and sanitation",
            "Technical civil works for telecom towers, server rooms, and solar plants"
          ],
          whatsapp_msg: "Hello, I would like information and a quote for Public Works & Civil Engineering."
        },
        renovation: {
          title: "Renovation & Interior / Exterior Fit-Out",
          summary: "Structural rehabilitation, compliance upgrades, and aesthetic modernization to extend the life and value of your built assets.",
          deliverables: [
            "Structural reinforcement, underpinning, and waterproofing",
            "Facade modernization, glazing, suspended ceilings, and architectural lighting",
            "Fit-out of corporate offices, lobbies, retail spaces, and residences",
            "Exterior works: paved courtyards, terraces, parking areas, and landscaping"
          ],
          whatsapp_msg: "Hello, I would like an estimate for an interior or exterior Renovation & Fit-Out project."
        },
        supervision: {
          title: "Project Management & Site Supervision",
          summary: "Independent, transparent site oversight ensuring strict compliance with construction drawings, schedules, safety protocols, and budgets.",
          deliverables: [
            "Multi-trade scheduling, site coordination, and progress management",
            "Material quality verification, concrete testing, and HSE safety compliance",
            "Periodic progress reports with site photography and budget tracking",
            "Support through provisional handover, snag resolution, and final delivery"
          ],
          whatsapp_msg: "Hello, I am looking for a Project Management & Site Supervision partner for my construction project."
        }
      },
      process_kicker: "Delivery Methodology",
      process_heading: "A disciplined five-stage execution process",
      process_desc: "Modeled on major construction group standards, our workflow structures every milestone to eliminate site surprises.",
      process_deliverable_label: "Deliverable",
      process_steps: {
        study: {
          title: "Site Study & Feasibility",
          desc: "Site visit, topographic review, terrain constraint assessment, and alignment on technical goals and budget.",
          deliverable: "Technical brief & project scope"
        },
        design: {
          title: "Design & 2D/3D Engineering",
          desc: "Production of architectural drawings, 3D visuals, and structural calculations approved with you prior to mobilization.",
          deliverable: "2D/3D drawings & structural notes"
        },
        costing: {
          title: "Costing & Master Schedule",
          desc: "Transparent itemized bill of quantities, certified material selection, and committed phase-by-phase schedule.",
          deliverable: "Detailed BOQ & master timeline"
        },
        execution: {
          title: "Execution & Quality Control",
          desc: "Deployment of site crews, trade coordination, continuous quality inspections, and structured progress updates.",
          deliverable: "Site reports & QA inspections"
        },
        handover: {
          title: "Handover & Warranties",
          desc: "Joint final inspection, snag list clearance, as-built documentation delivery, and post-handover support.",
          deliverable: "Handover certificate & as-built file"
        }
      },
      gallery_kicker: "Model Showcase",
      gallery_heading: "Model project gallery",
      gallery_desc: "Structured overview of our project typologies. These illustrative case sheets serve as ready-to-replace templates for your upcoming field photography.",
      gallery_model_tag: "Illustrative model project",
      gallery_view_details: "View technical sheet",
      gallery_empty: "No model projects match this category yet.",
      filters: {
        all: "All projects",
        architecture: "Architecture",
        building: "Building",
        civil: "Civil Works",
        renovation: "Renovation"
      },
      modal: {
        category_label: "Category",
        location_label: "Typical setting",
        surface_label: "Scale",
        duration_label: "Indicative duration",
        mission_label: "Scope of work",
        overview_title: "Model project overview",
        highlights_title: "Technical highlights & deliverables",
        notice: "Template showcase — easily swap the image and specifications with your completed site reference.",
        cta_similar: "Discuss a similar project on WhatsApp",
        close: "Close"
      },
      projects: {
        residence_horizons: {
          category_label: "Building",
          title: "Mixed-Use Commercial & Residential R+3",
          location: "Urban center · West Cameroon",
          surface: "1,450 sqm built",
          duration: "14 months",
          mission: "Structural, finishing & technical systems",
          excerpt: "Turnkey construction of a multi-story building combining ground-floor retail, offices, and contemporary apartments.",
          description: "This model case illustrates our end-to-end capability on multi-story buildings, from engineered foundations to architectural finishes and pre-wired fiber/CCTV systems.",
          highlights: [
            "Reinforced concrete column-and-beam structure sized for operational loads",
            "Modern ventilated facade with glass balustrades and solar shading",
            "Pre-equipped low-voltage cabling, access control, and solar backup readiness",
            "Disciplined site phasing with material quality checks at every pour"
          ]
        },
        villa_belvedere: {
          category_label: "Architecture",
          title: "Architectural Study — Contemporary R+1 Villa",
          location: "Residential district · Bafoussam",
          surface: "380 sqm floor area",
          duration: "6 weeks (design)",
          mission: "2D/3D design, structural package & permit",
          excerpt: "Bioclimatic design of a modern family residence prioritizing natural airflow, daylighting, and structural efficiency.",
          description: "Designed as a benchmark for private owners, this complete engineering package provides unambiguous execution drawings, true-to-life 3D renders, and accurate budgeting.",
          highlights: [
            "Floor plans, sections, elevations, and photorealistic 3D model",
            "Solar orientation optimization and integrated rainwater management",
            "Formwork, reinforcement drawings, and technical specification booklet",
            "Trade-by-trade cost estimate ready for immediate site mobilization"
          ]
        },
        ouvrage_ouest: {
          category_label: "Civil Works",
          title: "Roadway Paving & Reinforced Concrete Bridge",
          location: "Inter-municipal corridor · West Region",
          surface: "2.4 km + concrete bridge",
          duration: "9 months",
          mission: "Earthworks, civil structure & drainage",
          excerpt: "Construction of a surfaced roadway with a reinforced concrete crossing structure, sized storm drains, and safety barriers.",
          description: "Civil engineering showcase demonstrating mastery of layered earthworks, hydraulic sizing, and durable pavement design in high-rainfall regions.",
          highlights: [
            "Cut-and-fill earthworks with layer-by-layer compaction testing",
            "Reinforced concrete bridge with protected abutments and steel guardrails",
            "Continuous concrete stormwater drainage channels and outfalls",
            "Road markings and vertical signage compliant with highway standards"
          ]
        },
        siege_rehabilitation: {
          category_label: "Renovation",
          title: "Corporate Lobby Rehabilitation & Fit-Out",
          location: "Business district · Bafoussam / Douala",
          surface: "520 sqm renovated",
          duration: "3 months",
          mission: "Full renovation & multi-trade coordination",
          excerpt: "Complete modernization of an institutional reception space blending acoustic timber, architectural concrete, and warm recessed lighting.",
          description: "Demonstrates fast-track rehabilitation inside existing buildings, coordinating selective demolition, architectural finishes, HVAC, and concealed IT integration.",
          highlights: [
            "Acoustic slatted oak wall paneling paired with smooth architectural concrete",
            "Technical suspended ceilings integrating warm amber LEDs and HVAC",
            "Full replacement of high-performance glazed aluminum facades",
            "Tight occupied-site schedule with strict cleanliness and safety controls"
          ]
        }
      },
      cta_banner: {
        kicker: "Start your project",
        heading: "Have a plot, architectural plans, or a renovation project?",
        desc: "Message our engineering team directly on WhatsApp to schedule a site assessment or request a tailored budget estimate.",
        btn_whatsapp: "Request a quote on WhatsApp",
        btn_contact: "Go to contact form"
      }
    }
  },
  contact: {
    title: "Contact Us",
    desc: "Ready to transform your infrastructure? Our team of experts is at your disposal.",
    form_title: "Send us a message",
    name: "Full Name",
    email: "Email Address",
    subject: "Subject",
    subj_quote: "Request a quote",
    subj_support: "Technical Support",
    subj_wifi: "Wifi Zone Installation",
    subj_other: "Other",
    message: "Message",
    send: "Send message"
  },
  carousel: {
    section_title: "On the field",
    more_text_1: "AND MUCH",
    more_text_highlight: "MORE",
    more_text_2: "TO COME...",
    agri: {
      title: "TECHNICAL SCHOOL OF AGRICULTURE - DIBOMBARI",
      subtitle: "Installation of a complete solar video surveillance system with remote access"
    },
    palace: {
      title: "ROYAL PALACE OF BAFOUSSAM",
      subtitle: "Installation of cameras to monitor the entrance/exit of the chiefdom and its museum"
    },
    schools: {
      title: "SCHOOLS & EDUCATIONAL INSTITUTIONS",
      subtitle: "Installation of computer labs, network equipment, and cameras in several high schools and institutes"
    },
    servers: {
      title: "ENTERPRISE SERVERS AND NETWORKS",
      subtitle: "Installation of secure, custom-tailored networks and servers"
    },
    internet: {
      title: "HIGH-SPEED INTERNET INSTALLATION",
      subtitle: "Configuration of wifi zones (internet connection sales) or personal use"
    }
  },
  footer: {
    desc: "Your trusted partner for digital innovation and infrastructure security.",
    quick_links: "Quick Links",
    contact: "Contact Us"
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en }
    },
    lng: "fr",
    fallbackLng: "fr",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
