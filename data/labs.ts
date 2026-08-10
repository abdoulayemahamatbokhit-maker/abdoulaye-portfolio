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

  title: "MPLS Over ATM",

  description:
    "Deployment of an MPLS network over an ATM backbone with VRF isolation, LDP label distribution and OSPF routing.",

  overview:
    "This laboratory focused on building an MPLS infrastructure over an ATM backbone using Cisco routers. The implementation included customer routing with RIPv2, VRF creation for traffic isolation, ATM virtual circuit configuration, MPLS label exchange through LDP, OSPF deployment within the provider network, route redistribution, and end-to-end connectivity validation.",

  technologies: [
    "Cisco IOS",
    "MPLS",
    "ATM",
    "VRF",
    "LDP",
    "OSPF",
    "RIPv2"
  ],

  features: [
    "Customer Routing with RIPv2",
    "VRF Configuration",
    "ATM Virtual Circuits",
    "MPLS Label Distribution",
    "OSPF Routing",
    "Route Redistribution",
    "End-to-End Connectivity Test"
  ],

  pdf: "/pdf/labs/mpls-atm.pdf",

  image: "/images/projects/labs/mpls.png",
},

{
  id: 2,
  slug: "mp-bgp-vpn-mpls",

  title: "MP-BGP VPN MPLS",

  description:
    "Implementation of a Layer 3 MPLS VPN using MP-BGP, VRFs and IS-IS to securely connect multiple customer sites across a provider backbone.",

  overview:
    "This laboratory focused on designing and deploying a scalable MPLS Layer 3 VPN infrastructure. The project included customer routing with OSPF, VRF creation for traffic isolation, IS-IS deployment within the provider core, MP-BGP configuration for VPNv4 route exchange, MPLS activation across the backbone, route redistribution between OSPF and MP-BGP, and end-to-end connectivity validation between remote customer sites.",

  technologies: [
    "Cisco IOS",
    "MPLS",
    "MP-BGP",
    "IS-IS",
    "OSPF",
    "VRF",
    "LDP"
  ],

  features: [
    "VRF-based Traffic Isolation",
    "Customer OSPF Routing",
    "IS-IS Core Routing",
    "MP-BGP VPNv4 Configuration",
    "MPLS Backbone Deployment",
    "Route Redistribution",
    "End-to-End Connectivity Validation"
  ],

  pdf: "/pdf/labs/mp-bgp-vpn-mpls.pdf",

  image: "/images/projects/labs/mpbgp.png",
},
{
  id: 3,
  slug: "dns-dhcp",

  title: "DNS & DHCP Infrastructure",

  description:
    "Deployment of a Linux-based DNS and DHCP infrastructure using ISC DHCP Server and BIND9 to provide centralized IP address allocation and reliable name resolution.",

  overview:
    "This laboratory focused on designing and deploying a complete network services infrastructure on Ubuntu Server. The project included DHCP configuration with static and dynamic IP allocation, primary and secondary DNS server deployment using BIND9, forward and reverse DNS zone configuration, interface setup, service validation, and end-to-end connectivity testing to ensure reliable network communication.",

  technologies: [
    "Ubuntu Server",
    "ISC DHCP Server",
    "BIND9",
    "DNS",
    "DHCP",
    "Linux",
    "TCP/IP"
  ],

  features: [
    "DHCP Server Configuration",
    "Static & Dynamic IP Assignment",
    "Primary DNS Server",
    "Secondary DNS Server",
    "Forward & Reverse DNS Zones",
    "DNS Resolution Testing",
    "Network Connectivity Validation"
  ],

  pdf: "/pdf/labs/dns.pdf",

  image: "/images/projects/labs/dns.png",
},
{
  id: 4,

  slug: "patch-antenna",

  title: "Microstrip Patch Antenna Design",

  description:
    "Design and electromagnetic simulation of a 2.4 GHz microstrip patch antenna using Ansys HFSS, including performance analysis and radiation pattern evaluation.",

  overview:
    "This laboratory focused on the complete design and simulation of a microstrip patch antenna operating at 2.4 GHz. The project covered substrate modeling with FR4, patch geometry creation, feed line implementation, excitation port configuration, radiation boundary definition, frequency sweep, S-parameter analysis, and 3D radiation pattern evaluation to assess antenna performance.",

  technologies: [
    "Ansys HFSS",
    "Microstrip Patch Antenna",
    "Electromagnetic Simulation",
    "RF Design",
    "2.4 GHz",
    "FR4 Substrate"
  ],

  features: [
    "Patch Antenna Design",
    "FR4 Substrate Modeling",
    "Feed Line Design",
    "Lumped Port Excitation",
    "S11 Return Loss Analysis",
    "3D Radiation Pattern",
    "Electric & Magnetic Field Simulation"
  ],

  pdf: "/pdf/labs/antenne-patch.pdf",

  image: "/images/projects/labs/patch.png",
},
{
  id: 5,

  slug: "dipole-antenna",

  title: "Dipole Antenna Design",

  description:
    "Design and electromagnetic simulation of a 446 MHz dipole antenna using Ansys HFSS, including impedance matching and radiation pattern analysis.",

  overview:
    "This laboratory focused on the complete design and simulation of a half-wave dipole antenna operating at 446 MHz. The project included antenna geometry creation, feed structure implementation, simulation region definition, radiation setup, frequency sweep configuration, S-parameter analysis, and evaluation of the electric field distribution and radiation characteristics.",

  technologies: [
    "Ansys HFSS",
    "Dipole Antenna",
    "Electromagnetic Simulation",
    "RF Design",
    "446 MHz",
    "S-Parameters"
  ],

  features: [
    "Dipole Antenna Modeling",
    "Feed Structure Design",
    "Radiation Boundary Setup",
    "Frequency Sweep",
    "S11 Return Loss Analysis",
    "Electric Field Visualization",
    "Radiation Pattern Evaluation"
  ],

  pdf: "/pdf/labs/dipole.pdf",

  image: "/images/projects/labs/dipole.png",
},
{
  id: 6,

  slug: "ftth-network-architecture",

  title: "FTTH Network Architecture",

  description:
    "Comparative study of FTTH network architectures, including P2P, PON and AON, with an analysis of fiber deployment models and next-generation passive optical technologies.",

  overview:
    "This project explored modern Fiber To The Home (FTTH) infrastructures used by Internet Service Providers. The study compared Point-to-Point (P2P), Passive Optical Network (PON) and Active Optical Network (AON) architectures, examined optical access components such as OLTs, ONTs and splitters, and analyzed the evolution of GPON, EPON, WDM-PON and OFDMA-PON technologies with respect to scalability, bandwidth and deployment cost.",

  technologies: [
    "FTTH",
    "GPON",
    "EPON",
    "PON",
    "AON",
    "OLT",
    "ONT",
    "Fiber Optics"
  ],

  features: [
    "P2P Architecture Analysis",
    "Passive Optical Network (PON)",
    "Active Optical Network (AON)",
    "OLT & ONT Components",
    "Optical Splitter Design",
    "GPON & EPON Comparison",
    "Next-Generation FTTH Technologies"
  ],

  pdf: "/pdf/labs/ftth.pdf",

  image: "/images/projects/labs/ftth.png",
},
{
  id: 7,

  slug: "enterprise-network-security",

  title: "Enterprise Network Security",

  description:
    "Design and implementation of a secure enterprise network featuring network segmentation, high availability, access control, monitoring, and Linux network services.",

  overview:
    "This project focused on building a secure enterprise network infrastructure using Cisco routers and Linux servers. The implementation included IP addressing, DHCP services, secure Wi-Fi deployment, HSRP for gateway redundancy, ACL-based traffic filtering, static routing, TFTP backup, Syslog monitoring, Apache web hosting, Squid proxy, DNS resolution, FTP services, and end-to-end connectivity validation across multiple network segments including internal and external DMZs.",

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
    "TFTP"
  ],

  features: [
    "Enterprise IP Addressing Plan",
    "DHCP Deployment",
    "Secure Wi-Fi Configuration",
    "HSRP High Availability",
    "ACL-Based Traffic Filtering",
    "Static Routing",
    "TFTP Configuration Backup",
    "Centralized Syslog Monitoring",
    "Apache Web Server",
    "Squid Proxy Server",
    "DNS Server",
    "FTP Server",
    "End-to-End Connectivity Testing"
  ],

  pdf: "/pdf/labs/securite-reseaux.pdf",

  image: "/images/projects/labs/security.png",
},
];