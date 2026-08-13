export interface Lab {
  id: number;
  slug: string;
  title: string;
  description: string;
  overview: string;
  technologies: string[];
  features: string[];
  pdf: string;
  image: string;
  icon?: "server" | "network" | "antenna" | "wifi";
}

export const labs: Lab[] = [
  {
    id: 1,
    slug: "mpls-over-atm",

    title: "MPLS sur ATM",

    description:
      "Déploiement d'un réseau MPLS sur une infrastructure ATM avec isolation par VRF, distribution des labels par LDP et routage OSPF.",

    overview:
      "Ce laboratoire porte sur la mise en place d'une infrastructure MPLS sur un backbone ATM à l'aide de routeurs Cisco. L'implémentation comprend le routage client avec RIPv2, la création de VRF pour l'isolation du trafic, la configuration des circuits virtuels ATM, l'échange des labels MPLS via LDP, le déploiement d'OSPF au sein du réseau opérateur, la redistribution des routes et la validation de la connectivité de bout en bout.",

    technologies: [
      "Cisco IOS",
      "MPLS",
      "ATM",
      "VRF",
      "LDP",
      "OSPF",
      "RIPv2",
    ],

    features: [
      "Routage client avec RIPv2",
      "Configuration des VRF",
      "Circuits virtuels ATM",
      "Distribution des labels MPLS",
      "Routage OSPF",
      "Redistribution des routes",
      "Test de connectivité de bout en bout",
    ],

    pdf: "/pdf/labs/mpls-atm.pdf",

    image: "/images/projects/labs/mpls.png",
  },

  {
    id: 2,
    slug: "mp-bgp-vpn-mpls",

    title: "VPN MPLS avec MP-BGP",

    description:
      "Mise en œuvre d'un VPN MPLS de couche 3 utilisant MP-BGP, les VRF et IS-IS afin de connecter de manière sécurisée plusieurs sites clients à travers un backbone opérateur.",

    overview:
      "Ce laboratoire porte sur la conception et le déploiement d'une infrastructure VPN MPLS de couche 3 évolutive. Le projet comprend le routage client avec OSPF, la création de VRF pour l'isolation du trafic, le déploiement d'IS-IS au sein du cœur opérateur, la configuration de MP-BGP pour l'échange des routes VPNv4, l'activation de MPLS sur le backbone, la redistribution des routes entre OSPF et MP-BGP ainsi que la validation de la connectivité de bout en bout entre les différents sites clients.",

    technologies: [
      "Cisco IOS",
      "MPLS",
      "MP-BGP",
      "IS-IS",
      "OSPF",
      "VRF",
      "LDP",
    ],

    features: [
      "Isolation du trafic basée sur les VRF",
      "Routage client OSPF",
      "Routage du cœur avec IS-IS",
      "Configuration MP-BGP VPNv4",
      "Déploiement du backbone MPLS",
      "Redistribution des routes",
      "Validation de la connectivité de bout en bout",
    ],

    pdf: "/pdf/labs/mp-bgp-vpn-mpls.pdf",

    image: "/images/projects/labs/mpbgp.png",
  },

  {
    id: 3,
    slug: "dns-dhcp",

    title: "Infrastructure DNS & DHCP",

    description:
      "Déploiement d'une infrastructure DNS et DHCP basée sur Linux avec ISC DHCP Server et BIND9 pour assurer l'attribution centralisée des adresses IP et la résolution fiable des noms.",

    overview:
      "Ce laboratoire porte sur la conception et le déploiement d'une infrastructure complète de services réseau sur Ubuntu Server. Le projet comprend la configuration de DHCP avec attribution statique et dynamique des adresses IP, le déploiement de serveurs DNS primaire et secondaire avec BIND9, la configuration des zones DNS directes et inversées, la configuration des interfaces réseau, la validation des services et les tests de connectivité de bout en bout afin de garantir des communications réseau fiables.",

    technologies: [
      "Ubuntu Server",
      "ISC DHCP Server",
      "BIND9",
      "DNS",
      "DHCP",
      "Linux",
      "TCP/IP",
    ],

    features: [
      "Configuration du serveur DHCP",
      "Attribution statique et dynamique des adresses IP",
      "Serveur DNS primaire",
      "Serveur DNS secondaire",
      "Zones DNS directes et inversées",
      "Test de résolution DNS",
      "Validation de la connectivité réseau",
    ],

    pdf: "/pdf/labs/dns.pdf",

    image: "/images/projects/labs/dns.png",
  },

  {
    id: 4,
    slug: "patch-antenna",

    title: "Conception d'une antenne patch microstrip",

    description:
      "Conception et simulation électromagnétique d'une antenne patch microstrip à 2,4 GHz avec Ansys HFSS, incluant l'analyse des performances et l'évaluation du diagramme de rayonnement.",

    overview:
      "Ce laboratoire porte sur la conception et la simulation complète d'une antenne patch microstrip fonctionnant à 2,4 GHz. Le projet comprend la modélisation du substrat FR4, la création de la géométrie du patch, la conception de la ligne d'alimentation, la configuration du port d'excitation, la définition de la frontière de rayonnement, le balayage fréquentiel, l'analyse des paramètres S et l'évaluation du diagramme de rayonnement 3D afin d'analyser les performances de l'antenne.",

    technologies: [
      "Ansys HFSS",
      "Antenne patch microstrip",
      "Simulation électromagnétique",
      "Conception RF",
      "2,4 GHz",
    ],

    features: [
      "Conception de l'antenne patch",
      "Modélisation du substrat FR4",
      "Conception de la ligne d'alimentation",
      "Excitation par port lumped",
      "Analyse de la perte de retour S11",
      "Diagramme de rayonnement 3D",
      "Simulation des champs électriques et magnétiques",
    ],

    pdf: "/pdf/labs/antenne-patch.pdf",

    image: "/images/projects/labs/patch.png",
  },

  {
    id: 5,
    slug: "dipole-antenna",

    title: "Conception d'une antenne dipôle",

    description:
      "Conception et simulation électromagnétique d'une antenne dipôle à 446 MHz avec Ansys HFSS, incluant l'analyse de l'adaptation d'impédance et du diagramme de rayonnement.",

    overview:
      "Ce laboratoire porte sur la conception et la simulation complète d'une antenne dipôle demi-onde fonctionnant à 446 MHz. Le projet comprend la création de la géométrie de l'antenne, la mise en place de la structure d'alimentation, la définition de la région de simulation, la configuration des conditions de rayonnement, le paramétrage du balayage fréquentiel, l'analyse des paramètres S ainsi que l'évaluation de la distribution du champ électrique et des caractéristiques de rayonnement.",

    technologies: [
      "Ansys HFSS",
      "Antenne dipôle",
      "Simulation électromagnétique",
      "Conception RF",
      "446 MHz",
      "Paramètres S",
    ],

    features: [
      "Modélisation de l'antenne dipôle",
      "Conception de la structure d'alimentation",
      "Configuration de la frontière de rayonnement",
      "Balayage fréquentiel",
      "Analyse de la perte de retour S11",
      "Visualisation du champ électrique",
      "Évaluation du diagramme de rayonnement",
    ],

    pdf: "/pdf/labs/dipole.pdf",

    image: "/images/projects/labs/dipole.png",
  },

  {
    id: 6,
    slug: "ftth-network-architecture",

    title: "Architecture réseau FTTH",

    description:
      "Étude comparative des architectures réseau FTTH, notamment P2P, PON et AON, avec analyse des modèles de déploiement de la fibre et des technologies optiques passives de nouvelle génération.",

    overview:
      "Ce projet porte sur l'étude des infrastructures modernes Fiber To The Home (FTTH) utilisées par les fournisseurs d'accès Internet. L'étude compare les architectures Point-to-Point (P2P), Passive Optical Network (PON) et Active Optical Network (AON), analyse les composants d'accès optique tels que les OLT, ONT et splitters, et étudie l'évolution des technologies GPON, EPON, WDM-PON et OFDMA-PON en fonction de leur évolutivité, de leur bande passante et de leur coût de déploiement.",

    technologies: [
      "FTTH",
      "GPON",
      "EPON",
      "PON",
      "AON",
      "OLT",
      "ONT",
      "Fibre optique",
    ],

    features: [
      "Analyse de l'architecture P2P",
      "Réseau optique passif (PON)",
      "Réseau optique actif (AON)",
      "Composants OLT et ONT",
      "Conception des splitters optiques",
      "Comparaison GPON et EPON",
      "Technologies FTTH de nouvelle génération",
    ],

    pdf: "/pdf/labs/ftth.pdf",

    image: "/images/projects/labs/ftth.png",
  },

  {
    id: 7,
    slug: "enterprise-network-security",

    title: "Sécurité des réseaux d'entreprise",

    description:
      "Conception et mise en œuvre d'un réseau d'entreprise sécurisé intégrant la segmentation réseau, la haute disponibilité, le contrôle d'accès, la supervision et différents services réseau Linux.",

    overview:
      "Ce projet porte sur la conception d'une infrastructure réseau d'entreprise sécurisée à l'aide de routeurs Cisco et de serveurs Linux. L'implémentation comprend le plan d'adressage IP, les services DHCP, le déploiement d'un réseau Wi-Fi sécurisé, HSRP pour la redondance des passerelles, le filtrage du trafic basé sur les ACL, le routage statique, la sauvegarde TFTP, la supervision Syslog, l'hébergement Web avec Apache, le proxy Squid, la résolution DNS, les services FTP et la validation de la connectivité de bout en bout sur plusieurs segments réseau, notamment les DMZ internes et externes.",

    technologies: [
      "Cisco IOS",
      "Linux",
      "Apache",
      "Squid Proxy",
      "BIND9",
      "VSFTPD",
      "DHCP",
      "DNS",
      "HSRP",
      "ACL",
      "Syslog",
      "TFTP",
    ],

    features: [
      "Plan d'adressage IP d'entreprise",
      "Déploiement du DHCP",
      "Configuration d'un réseau Wi-Fi sécurisé",
      "Haute disponibilité HSRP",
      "Filtrage du trafic basé sur les ACL",
      "Routage statique",
      "Sauvegarde de configuration avec TFTP",
      "Supervision Syslog centralisée",
      "Serveur Web Apache",
      "Serveur Proxy Squid",
      "Serveur DNS",
      "Serveur FTP",
      "Tests de connectivité de bout en bout",
    ],

    pdf: "/pdf/labs/securite-reseaux.pdf",

    image: "/images/projects/labs/security.png",
  },
];