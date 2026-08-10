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
      "A Zero Trust Network Access (ZTNA) platform built to secure enterprise applications using identity-based authentication, policy-based authorization and continuous verification.",

    overview:
      "This project demonstrates the implementation of a complete Zero Trust Network Access architecture using modern open-source technologies. It enables secure access to internal web applications without exposing the corporate network. The solution combines Identity and Access Management (IAM), reverse proxy, secure authentication and real-time monitoring to provide a scalable and enterprise-grade security platform.",

    objectives: [
      "Secure internal web applications",
      "Implement Identity-Based Access Control",
      "Replace traditional VPN access",
      "Centralize authentication using Keycloak",
      "Monitor infrastructure with Prometheus and Grafana",
    ],

    challenges:
      "The main challenge was integrating multiple open-source technologies into a secure Zero Trust architecture while maintaining high availability, scalability and ease of administration.",

    solution:
      "The platform uses Keycloak as the Identity Provider, Pomerium as the identity-aware access proxy, Nginx as the reverse proxy and Cloudflare for DNS and SSL protection. Monitoring is provided through Prometheus, Node Exporter and Grafana.",

    features: [
      "Single Sign-On (SSO)",
      "Identity-Based Authentication",
      "Policy-Based Authorization",
      "HTTPS Reverse Proxy",
      "Real-Time Monitoring",
      "Zero Trust Security",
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
          "Provides DNS resolution, SSL termination and edge protection before requests reach the infrastructure.",
      },
      {
        icon: "🌐",
        title: "Nginx",
        description:
          "Acts as the reverse proxy handling secure HTTPS connections.",
      },
      {
        icon: "🔐",
        title: "Pomerium",
        description:
          "Identity-aware access gateway enforcing Zero Trust policies.",
      },
      {
        icon: "👤",
        title: "Keycloak",
        description:
          "Provides centralized identity management, SSO and authentication.",
      },
      {
        icon: "📊",
        title: "Monitoring",
        description:
          "Prometheus, Grafana and Node Exporter provide real-time monitoring.",
      },
    ],

    timeline: [
      {
        title: "Infrastructure Preparation",
        description:
          "Ubuntu servers were installed and network connectivity configured.",
      },
      {
        title: "Identity Management",
        description:
          "Keycloak was deployed and configured for authentication and SSO.",
      },
      {
        title: "ZTNA Gateway",
        description:
          "Pomerium was configured to secure application access.",
      },
      {
        title: "Reverse Proxy",
        description:
          "Nginx and Cloudflare were integrated for HTTPS and DNS.",
      },
      {
        title: "Monitoring",
        description:
          "Prometheus, Grafana and Node Exporter were deployed.",
      },
      {
        title: "Validation",
        description:
          "Authentication, monitoring and security policies were tested.",
      },
    ],

    guides: [
      {
        title: "Keycloak Configuration Guide",
        file: "/pdf/ztna/keycloak.pdf",
      },
      {
        title: "Pomerium Configuration Guide",
        file: "/pdf/ztna/pomerium.pdf",
      },
      {
        title: "Monitoring Stack Guide",
        file: "/pdf/ztna/report.pdf",
      },
      {
        title: "Web Server Configuration Guide",
        file: "/pdf/ztna/serveur_web.pdf",
      },
    ],
  },

  {
    id: "enterprise-network-security",

    title: "Enterprise Network Security",

    category: "Network Security",

    description:
      "A secure enterprise network architecture featuring DMZ segmentation, high availability, Linux network services, traffic filtering, monitoring and secure Internet access using Cisco and Linux technologies.",

    overview:
      "This project demonstrates the design and implementation of a complete enterprise network infrastructure using Cisco routers, switches and Linux servers. The solution includes internal and external DMZs, HSRP redundancy, ACL security, DNS, DHCP, Apache, Squid Proxy, FTP, Syslog and TFTP services.",

    objectives: [
      "Design a secure enterprise network",
      "Implement DMZ segmentation",
      "Deploy HSRP redundancy",
      "Configure Linux network services",
      "Secure traffic using ACLs",
      "Validate end-to-end connectivity",
    ],

    challenges:
      "Integrating multiple Cisco and Linux services while maintaining redundancy, scalability and security across all network zones.",

    solution:
      "The solution combines Cisco IOS routing and switching with Linux-based services including Apache, BIND9, ISC DHCP Server, Squid Proxy, VSFTPD, Syslog and TFTP.",

    features: [
      "Enterprise IP Addressing",
      "Internal & External DMZ",
      "HSRP High Availability",
      "Access Control Lists",
      "Apache Web Server",
      "Squid Proxy",
      "DNS Server",
      "DHCP Server",
      "FTP Server",
      "Centralized Syslog",
      "TFTP Backup",
    ],

    technologies: [
      "Cisco IOS",
      "HSRP",
      "ACL",
      "Apache",
      "BIND9",
      "ISC DHCP",
      "Squid",
      "VSFTPD",
      "Syslog",
      "TFTP",
    ],

    image: "/images/projects/labs/securite.png",

    pdf: "/pdf/labs/securite-reseaux.pdf",

    architecture: [
      {
        icon: "🌐",
        title: "Cisco Infrastructure",
        description:
          "Cisco routers and switches provide routing, switching and VLAN segmentation.",
      },
      {
        icon: "🛡️",
        title: "HSRP",
        description:
          "Provides gateway redundancy and high availability.",
      },
      {
        icon: "🔒",
        title: "Access Control Lists",
        description:
          "ACLs filter traffic between LAN, DMZ and administrative networks.",
      },
      {
        icon: "🖥️",
        title: "Linux Services",
        description:
          "Apache, BIND9, ISC DHCP, Squid Proxy, VSFTPD, Syslog and TFTP services.",
      },
    ],

    timeline: [
      {
        title: "Network Design",
        description:
          "Designed the enterprise topology and IP addressing plan.",
      },
      {
        title: "Routing & Switching",
        description:
          "Configured Cisco routers, switches and HSRP redundancy.",
      },
      {
        title: "Linux Services",
        description:
          "Installed Apache, DNS, DHCP, FTP and Proxy services.",
      },
      {
        title: "Security",
        description:
          "Configured ACLs and isolated the internal and external DMZs.",
      },
      {
        title: "Testing",
        description:
          "Validated connectivity, redundancy and network security.",
      },
    ],

    guides: [
      {
        title: "Enterprise Network Security Report",
        file: "/pdf/labs/securite-reseaux.pdf",
      },
      {
        title: "Routing & HSRP Configuration",
        file: "/pdf/labs/securite-reseaux.pdf",
      },
      {
        title: "Linux Network Services",
        file: "/pdf/labs/securite-reseaux.pdf",
      },
      {
        title: "ACL & Security Policies",
        file: "/pdf/labs/securite-reseaux.pdf",
      },
    ],
  },
];

export default projects;