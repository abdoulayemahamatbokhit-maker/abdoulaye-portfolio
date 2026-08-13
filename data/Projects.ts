export interface ArchitectureItem {
  icon: string;
  title: string;
  description: string;
}

export interface TimelineItem {
  title: string;
  description: string;
}

export interface Guide {
  title: string;
  file: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  objectives: string[];
  challenges: string;
  solution: string;
  features: string[];
  technologies: string[];
  image: string;
  pdf: string;
  architecture: ArchitectureItem[];
  timeline: TimelineItem[];
  guides: Guide[];
}

const projects: Project[] = [
  {
    id: "ztna",

    title: "ZTNA",

    category: "Zero Trust",

    description:
      "Une plateforme Zero Trust Network Access (ZTNA) conçue pour sécuriser les applications d'entreprise grâce à une authentification basée sur l'identité, une autorisation basée sur des politiques et une vérification continue.",

    overview:
      "Ce projet présente la mise en œuvre d'une architecture complète Zero Trust Network Access à l'aide de technologies open source modernes. La solution permet un accès sécurisé aux applications web internes sans exposer directement le réseau de l'entreprise. Elle combine la gestion des identités et des accès (IAM), un reverse proxy, une authentification sécurisée et une supervision en temps réel afin de fournir une plateforme de sécurité évolutive et adaptée aux environnements professionnels.",

    objectives: [
      "Sécuriser les applications web internes",
      "Mettre en place un contrôle d'accès basé sur l'identité",
      "Remplacer l'accès traditionnel par VPN",
      "Centraliser l'authentification avec Keycloak",
      "Superviser l'infrastructure avec Prometheus et Grafana",
    ],

    challenges:
      "Le principal défi consistait à intégrer plusieurs technologies open source au sein d'une architecture Zero Trust sécurisée tout en garantissant une haute disponibilité, une bonne évolutivité et une administration simplifiée.",

    solution:
      "La plateforme utilise Keycloak comme fournisseur d'identité, Pomerium comme proxy d'accès basé sur l'identité, Nginx comme reverse proxy et Cloudflare pour le DNS et la protection SSL. La supervision est assurée par Prometheus, Node Exporter et Grafana.",

    features: [
      "Authentification unique (SSO)",
      "Authentification basée sur l'identité",
      "Autorisation basée sur des politiques",
      "Reverse Proxy HTTPS",
      "Supervision en temps réel",
      "Sécurité Zero Trust",
    ],

    technologies: [
      "Keycloak",
      "Pomerium",
      "Nginx",
      "Cloudflare",
      "Grafana",
      "Prometheus",
      "Node Exporter",
    ],

    image: "/images/projects/ztna/Ztna.png",

    pdf: "/pdf/ztna/rapport.pdf",

    architecture: [
      {
        icon: "☁️",
        title: "Cloudflare",
        description:
          "Fournit la résolution DNS, la terminaison SSL et une protection en périphérie avant que les requêtes n'atteignent l'infrastructure.",
      },
      {
        icon: "🌐",
        title: "Nginx",
        description:
          "Agit comme reverse proxy et gère les connexions HTTPS sécurisées.",
      },
      {
        icon: "🔐",
        title: "Pomerium",
        description:
          "Passerelle d'accès basée sur l'identité qui applique les politiques Zero Trust.",
      },
      {
        icon: "👤",
        title: "Keycloak",
        description:
          "Fournit la gestion centralisée des identités, le SSO et l'authentification.",
      },
      {
        icon: "📊",
        title: "Supervision",
        description:
          "Prometheus, Grafana et Node Exporter assurent la supervision de l'infrastructure en temps réel.",
      },
    ],

    timeline: [
      {
        title: "Préparation de l'infrastructure",
        description:
          "Les serveurs Ubuntu ont été installés et la connectivité réseau a été configurée.",
      },
      {
        title: "Gestion des identités",
        description:
          "Keycloak a été déployé et configuré pour assurer l'authentification et le SSO.",
      },
      {
        title: "Passerelle ZTNA",
        description:
          "Pomerium a été configuré afin de sécuriser l'accès aux applications.",
      },
      {
        title: "Reverse Proxy",
        description:
          "Nginx et Cloudflare ont été intégrés pour la gestion du HTTPS et du DNS.",
      },
      {
        title: "Supervision",
        description:
          "Prometheus, Grafana et Node Exporter ont été déployés.",
      },
      {
        title: "Validation",
        description:
          "L'authentification, la supervision et les politiques de sécurité ont été testées.",
      },
    ],

    guides: [
      {
        title: "Guide de configuration de Keycloak",
        file: "/pdf/ztna/keycloak.pdf",
      },
      {
        title: "Guide de configuration de Pomerium",
        file: "/pdf/ztna/pomerium.pdf",
      },
      {
        title: "Guide de la plateforme de supervision",
        file: "/pdf/ztna/report.pdf",
      },
      {
        title: "Guide de configuration du serveur Web",
        file: "/pdf/ztna/serveur_web.pdf",
      },
    ],
  },

  {
    id: "enterprise-network-security",

    title: "Sécurité des réseaux d'entreprise",

    category: "Sécurité réseau",

    description:
      "Une architecture réseau d'entreprise sécurisée intégrant la segmentation DMZ, la haute disponibilité, les services réseau Linux, le filtrage du trafic, la supervision et un accès sécurisé à Internet à l'aide de technologies Cisco et Linux.",

    overview:
      "Ce projet présente la conception et la mise en œuvre d'une infrastructure réseau d'entreprise complète à l'aide de routeurs, commutateurs Cisco et serveurs Linux. La solution comprend des DMZ internes et externes, une redondance HSRP, des ACL de sécurité, ainsi que des services DNS, DHCP, Apache, Squid Proxy, FTP, Syslog et TFTP.",

    objectives: [
      "Concevoir un réseau d'entreprise sécurisé",
      "Mettre en place une segmentation DMZ",
      "Déployer une redondance HSRP",
      "Configurer les services réseau Linux",
      "Sécuriser le trafic avec des ACL",
      "Valider la connectivité de bout en bout",
    ],

    challenges:
      "L'intégration de plusieurs services Cisco et Linux tout en maintenant la redondance, l'évolutivité et la sécurité sur l'ensemble des différentes zones du réseau.",

    solution:
      "La solution combine le routage et la commutation Cisco IOS avec des services basés sur Linux, notamment Apache, BIND9, ISC DHCP Server, Squid Proxy, VSFTPD, Syslog et TFTP.",

    features: [
      "Plan d'adressage IP d'entreprise",
      "DMZ interne et externe",
      "Haute disponibilité HSRP",
      "Listes de contrôle d'accès (ACL)",
      "Serveur Web Apache",
      "Proxy Squid",
      "Serveur DNS",
      "Serveur DHCP",
      "Serveur FTP",
      "Syslog centralisé",
      "Sauvegarde TFTP",
    ],

    technologies: [
      "Cisco IOS",
      "HSRP",
      "ACL",
      "Apache",
      "ISC DHCP",
      "Squid",
    ],

    image: "/images/projects/labs/securite.png",

    pdf: "/pdf/labs/securite-reseaux.pdf",

    architecture: [
      {
        icon: "🌐",
        title: "Infrastructure Cisco",
        description:
          "Les routeurs et commutateurs Cisco assurent le routage, la commutation et la segmentation des VLAN.",
      },
      {
        icon: "🛡️",
        title: "HSRP",
        description:
          "Assure la redondance de la passerelle et la haute disponibilité du réseau.",
      },
      {
        icon: "🔒",
        title: "Listes de contrôle d'accès",
        description:
          "Les ACL filtrent le trafic entre les réseaux LAN, DMZ et les réseaux d'administration.",
      },
      {
        icon: "🖥️",
        title: "Services Linux",
        description:
          "Les services Apache, BIND9, ISC DHCP, Squid Proxy, VSFTPD, Syslog et TFTP sont déployés sur Linux.",
      },
    ],

    timeline: [
      {
        title: "Conception du réseau",
        description:
          "Conception de la topologie d'entreprise et du plan d'adressage IP.",
      },
      {
        title: "Routage et commutation",
        description:
          "Configuration des routeurs, des commutateurs Cisco et de la redondance HSRP.",
      },
      {
        title: "Services Linux",
        description:
          "Installation et configuration des services Apache, DNS, DHCP, FTP et Proxy.",
      },
      {
        title: "Sécurité",
        description:
          "Configuration des ACL et isolation des DMZ internes et externes.",
      },
      {
        title: "Tests",
        description:
          "Validation de la connectivité, de la redondance et de la sécurité du réseau.",
      },
    ],

    guides: [
      {
        title: "Rapport sur la sécurité du réseau d'entreprise",
        file: "/pdf/labs/securite-reseaux.pdf",
      },
      {
        title: "Configuration du routage et de HSRP",
        file: "/pdf/labs/securite-reseaux.pdf",
      },
      {
        title: "Services réseau Linux",
        file: "/pdf/labs/securite-reseaux.pdf",
      },
      {
        title: "ACL et politiques de sécurité",
        file: "/pdf/labs/securite-reseaux.pdf",
      },
    ],
  },
];

export default projects;