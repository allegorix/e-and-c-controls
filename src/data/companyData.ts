import { ProjectItem, ExpertiseItem, InfrastructureItem } from '../types';

export const COMPANY_INFO = {
  name: "E&C Controls",
  documentTitle: "Electrical Contractor Company Profile",
  address: "Pazhayidath, Velloor P O, Kottayam 686501, Kerala, India",
  addressShort: "Pazhayidath, Velloor P O, Kottayam 686501",
  phones: [
    { display: "+91-9447115701", tel: "+919447115701" },
    { display: "+91 6238097639", tel: "+916238097639" }
  ],
  googleMapsUrl: "https://maps.app.goo.gl/PXFfZVaDvScVBAp6A?g_st=aw",
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=HJV2%2BRR6+E+and+C+Controls+Electrical+Contractors,+Kerala+686501&t=&z=16&ie=UTF8&iwloc=&output=embed",

  overview: [
    "We are a professionally managed Electrical Contracting firm specializing in the execution of a wide range of electrical works, including Extra High Tension (EHT) Substations, High Tension (HT) & Low Tension (LT) installations, industrial electrification, and infrastructure projects.",
    "With a strong commitment to quality, safety, and timely delivery, we provide end-to-end electrical solutions from design and installation to testing and commissioning."
  ],

  keyStrengths: [
    "Experienced technical team with skilled engineers and supervisors",
    "Proven track record in handling large-scale electrical projects",
    "Strict adherence to safety standards and statutory regulations",
    "Timely project execution with quality assurance",
    "Capability to handle turnkey electrical projects"
  ],

  vision: "To become a trusted and leading electrical contracting company delivering reliable, safe, and efficient electrical solutions across all sectors.",

  mission: [
    "To execute projects with excellence and professionalism",
    "To maintain long-term relationships with clients"
  ],

  totalExecutedValueLakhs: 2031,
};

export const EXPERTISE_LIST: ExpertiseItem[] = [
  { id: "eht-substations", title: "EHT Substations (110kV / 66kV / 33kV / 11kV)", iconName: "Zap" },
  { id: "ht-lt-installations", title: "HT & LT Electrical Installations", iconName: "Cpu" },
  { id: "transformer-erection", title: "Transformer Erection, Testing & Commissioning", iconName: "Box" },
  { id: "switchyard-development", title: "Switchyard Development", iconName: "Grid" },
  { id: "cable-laying", title: "Underground & Overhead Cable Laying", iconName: "Workflow" },
  { id: "industrial-electrification", title: "Industrial Electrification", iconName: "Factory" },
  { id: "commercial-residential", title: "Commercial & Residential Electrical Works", iconName: "Building2" },
  { id: "dg-installation", title: "DG Set Installation & Synchronization", iconName: "Power" },
  { id: "earthing-lightning", title: "Earthing & Lightning Protection Systems", iconName: "ShieldAlert" },
  { id: "panel-installation", title: "Electrical Panel Installation (HT/LT Panels)", iconName: "Layers" },
  { id: "maintenance-amc", title: "Maintenance & Annual Service Contracts", iconName: "Wrench" }
];

export const INFRASTRUCTURE_ITEMS: InfrastructureItem[] = [
  { id: "infra-1", name: "Cable laying equipment", iconName: "Workflow" },
  { id: "infra-2", name: "Transformer handling tools", iconName: "Box" },
  { id: "infra-3", name: "Testing instruments (Megger, Relay Testing Kits, etc.)", iconName: "Gauge" },
  { id: "infra-4", name: "Safety equipment as per industry standards", iconName: "ShieldCheck" }
];

export const MAJOR_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    client: "Malayala Manorama Co Pvt Ltd",
    scope: "HT and LT Electrification works for their Modern Japanese press at Trivandrum, Kollam, and Pathanamthitta Units.",
    costInLakhs: 800
  },
  {
    id: "proj-2",
    client: "HOMCO Ltd Alappuzha",
    scope: "HT and LT Electrification works for their Modern Factory Buildings at Alappuzha.",
    costInLakhs: 577
  },
  {
    id: "proj-3",
    client: "NSS Medical Mission Hospitals, Changanacherry and Pandalam",
    scope: "HT and LT Electrification works.",
    costInLakhs: 500
  },
  {
    id: "proj-4",
    client: "MILMA Palakkad",
    scope: "HT and LT Electrification works at Cattle Feed Plant at Malampuzha, Palakkad.",
    costInLakhs: 154
  }
];

export const OTHER_CLIENTS_AND_SECTORS: string[] = [
  "We are doing ISRO, Railway and many other Private / Quasi-Government jobs.",
  "Infrastructure Developers"
];

export const QUALITY_SAFETY_RULES: string[] = [
  "IS Standards and Electrical Regulations",
  "Safety norms for high-voltage installations",
  "Quality control procedures at every stage of execution"
];
