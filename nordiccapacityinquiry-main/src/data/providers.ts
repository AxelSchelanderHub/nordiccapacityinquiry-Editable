export interface ProviderLink {
  label: string;
  url: string;
}

export interface Provider {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  description: string;
  tags: string[];
  links: ProviderLink[];
  salesEmail?: string;
  // comparison dimensions
  topologyOptions: string[];
  complianceCerts: string[];
  coolingTypes: string[];
  connectivityOptions: string[];
}

export interface Distributor {
  id: string;
  name: string;
  description: string;
  links: ProviderLink[];
}

export const providers: Provider[] = [
  // Sweden
  {
    id: "ecodatacenter",
    name: "EcoDataCenter",
    country: "Sweden",
    countryCode: "SE",
    description: "Sustainable colocation including larger deployments and wholesale positioning.",
    tags: ["Sustainable", "Wholesale", "Large-scale"],
    links: [
      { label: "Sales Contact", url: "https://ecodatacenter.com/contact/" },
    ],
    salesEmail: "sales@ecodatacenter.com",
    topologyOptions: ["Colocation", "Wholesale"],
    complianceCerts: ["ISO 27001"],
    coolingTypes: ["Air", "Free cooling"],
    connectivityOptions: ["Carrier-neutral"],
  },
  {
    id: "conapto",
    name: "Conapto",
    country: "Sweden",
    countryCode: "SE",
    description: "Dedicated suites and private rooms — ideal for secure, segregated AI/ML installs.",
    tags: ["Private suites", "Dedicated rooms", "AI/ML ready"],
    links: [
      { label: "Contact Sales", url: "https://www.conapto.com/contact/" },
      { label: "Dedicated Suites", url: "https://www.conapto.com/colocation/dedicated-suite/" },
    ],
    salesEmail: "sales@conapto.com",
    topologyOptions: ["Private suite", "Dedicated room"],
    complianceCerts: ["ISO 27001", "SOC 2"],
    coolingTypes: ["Air", "Liquid-ready"],
    connectivityOptions: ["Carrier-neutral", "IX access"],
  },
  {
    id: "digital-realty-se",
    name: "Digital Realty",
    country: "Sweden",
    countryCode: "SE",
    description: "From cabinets to multi-MW suites on Stockholm campus.",
    tags: ["Multi-MW", "Global provider", "Wholesale"],
    links: [
      { label: "Request a Tour", url: "https://www.digitalrealty.com/data-centers/stockholm" },
    ],
    salesEmail: "sales@digitalrealty.com",
    topologyOptions: ["Cabinet", "Suite", "Multi-MW"],
    complianceCerts: ["ISO 27001", "SOC 2", "PCI DSS"],
    coolingTypes: ["Air", "Liquid-ready"],
    connectivityOptions: ["Carrier-neutral", "IX access", "Cross-connects"],
  },
  {
    id: "equinix-se",
    name: "Equinix",
    country: "Sweden",
    countryCode: "SE",
    description: "Retail to larger cage/suite deployments; xScale for multi-MW in some markets.",
    tags: ["xScale", "Global provider", "Suite/Cage"],
    links: [
      { label: "Contact Sales", url: "https://www.equinix.com/contact-us" },
      { label: "Stockholm Campus", url: "https://www.equinix.com/data-centers/europe-colocation/sweden-colocation/stockholm-data-centers" },
    ],
    salesEmail: "sales@equinix.com",
    topologyOptions: ["Cage", "Suite", "xScale multi-MW"],
    complianceCerts: ["ISO 27001", "SOC 2", "PCI DSS"],
    coolingTypes: ["Air", "Liquid-ready", "Rear-door HX"],
    connectivityOptions: ["Carrier-neutral", "IX access", "Cross-connects", "Cloud on-ramp"],
  },
  {
    id: "bahnhof",
    name: "Bahnhof",
    country: "Sweden",
    countryCode: "SE",
    description: "Colocation that scales; direct sales contact available.",
    tags: ["Scalable", "Swedish operator"],
    links: [
      { label: "Colocation Contact", url: "https://www.bahnhof.se/kontakt" },
    ],
    salesEmail: "info@bahnhof.se",
    topologyOptions: ["Colocation", "Scalable"],
    complianceCerts: ["ISO 27001"],
    coolingTypes: ["Air"],
    connectivityOptions: ["Carrier-neutral"],
  },
  {
    id: "globalconnect-se",
    name: "GlobalConnect",
    country: "Sweden",
    countryCode: "SE",
    description: "Colocation with bundled connectivity across the Nordics.",
    tags: ["Bundled connectivity", "Nordic coverage"],
    links: [
      { label: "Data Center & Colocation", url: "https://globalconnect.se/foretag/datacenter/" },
      { label: "Contact (Sweden)", url: "https://globalconnect.se/foretag/kontakta-oss/" },
    ],
    salesEmail: "info@globalconnect.se",
    topologyOptions: ["Colocation"],
    complianceCerts: ["ISO 27001"],
    coolingTypes: ["Air"],
    connectivityOptions: ["Bundled connectivity", "Dark fiber"],
  },
  // Norway
  {
    id: "green-mountain",
    name: "Green Mountain",
    country: "Norway",
    countryCode: "NO",
    description: "Secure + sustainable campus model; colocation and build-to-suit.",
    tags: ["Sustainable", "Build-to-suit", "Secure campus"],
    links: [
      { label: "Contact Sales", url: "https://greenmountain.no/contact/" },
      { label: "Colocation", url: "https://greenmountain.no/colocation/" },
    ],
    salesEmail: "sales@greenmountain.no",
    topologyOptions: ["Colocation", "Build-to-suit"],
    complianceCerts: ["ISO 27001", "SOC 2"],
    coolingTypes: ["Free cooling", "Fjord cooling"],
    connectivityOptions: ["Carrier-neutral", "Dark fiber"],
  },
  {
    id: "bulk-no",
    name: "Bulk Infrastructure",
    country: "Norway",
    countryCode: "NO",
    description: "Colocation and wholesale-style capacity with request-a-quote workflow.",
    tags: ["Wholesale", "Large-scale", "Nordic portfolio"],
    links: [
      { label: "Request a Quote", url: "https://bulkinfrastructure.com/data-centers" },
      { label: "Direct Enquiry", url: "https://bulkinfrastructure.com/contact" },
    ],
    salesEmail: "sales@bulkinfrastructure.com",
    topologyOptions: ["Colocation", "Wholesale", "Build-to-suit"],
    complianceCerts: ["ISO 27001"],
    coolingTypes: ["Air", "Free cooling"],
    connectivityOptions: ["Carrier-neutral", "Dark fiber", "Subsea cables"],
  },
  {
    id: "lefdal",
    name: "Lefdal Mine Data Centers",
    country: "Norway",
    countryCode: "NO",
    description: "Bespoke colocation from racks to purpose-built halls in a former mine.",
    tags: ["Purpose-built halls", "Sustainable", "Unique facility"],
    links: [
      { label: "Contact", url: "https://www.lefdalmine.com/contact/" },
      { label: "Colocation", url: "https://www.lefdalmine.com/colocation/" },
    ],
    salesEmail: "info@lefdalmine.com",
    topologyOptions: ["Rack", "Purpose-built hall"],
    complianceCerts: ["ISO 27001"],
    coolingTypes: ["Fjord cooling", "Free cooling"],
    connectivityOptions: ["Carrier-neutral", "Dark fiber"],
  },
  // Denmark
  {
    id: "stack-dk",
    name: "STACK Infrastructure",
    country: "Denmark",
    countryCode: "DK",
    description: "Large-scale sites suitable for high-density AI/ML workloads.",
    tags: ["High-density", "AI/ML", "Large-scale"],
    links: [
      { label: "Contact", url: "https://www.stackinfra.com/contact/" },
      { label: "Copenhagen Campus", url: "https://www.stackinfra.com/data-centers/europe/copenhagen/" },
    ],
    salesEmail: "info@stackinfra.com",
    topologyOptions: ["Suite", "Multi-MW", "Build-to-suit"],
    complianceCerts: ["ISO 27001", "SOC 2"],
    coolingTypes: ["Air", "Liquid-ready"],
    connectivityOptions: ["Carrier-neutral", "IX access"],
  },
  {
    id: "bulk-dk",
    name: "Bulk Infrastructure",
    country: "Denmark",
    countryCode: "DK",
    description: "DK capacity as part of Nordics portfolio — colocation with quote workflow.",
    tags: ["Wholesale", "Nordic portfolio"],
    links: [
      { label: "Contact / Enquiry", url: "https://bulkinfrastructure.com/contact" },
      { label: "Request a Quote", url: "https://bulkinfrastructure.com/data-centers" },
    ],
    salesEmail: "sales@bulkinfrastructure.com",
    topologyOptions: ["Colocation", "Wholesale"],
    complianceCerts: ["ISO 27001"],
    coolingTypes: ["Air", "Free cooling"],
    connectivityOptions: ["Carrier-neutral", "Dark fiber"],
  },
  // Finland
  {
    id: "verne-fi",
    name: "Verne",
    country: "Finland",
    countryCode: "FI",
    description: "Finland capacity with sustainable compute; enterprise + hyperscale posture.",
    tags: ["Sustainable", "Hyperscale", "Enterprise"],
    links: [
      { label: "Sales Contact", url: "https://verneglobal.com/contact/" },
      { label: "Finland Capability", url: "https://verneglobal.com/locations/finland/" },
    ],
    salesEmail: "sales@verneglobal.com",
    topologyOptions: ["Colocation", "Build-to-suit"],
    complianceCerts: ["ISO 27001"],
    coolingTypes: ["Free cooling", "Air"],
    connectivityOptions: ["Carrier-neutral"],
  },
  {
    id: "telia-fi",
    name: "Telia",
    country: "Finland",
    countryCode: "FI",
    description: "Data center services including colocation — good for regulated workloads.",
    tags: ["Regulated workloads", "Telco-grade"],
    links: [
      { label: "Colocation Page", url: "https://www.telia.fi/yrityksille/tuotteet/pilvipalvelut/konesali" },
    ],
    salesEmail: "info@telia.fi",
    topologyOptions: ["Colocation"],
    complianceCerts: ["ISO 27001", "SOC 2"],
    coolingTypes: ["Air"],
    connectivityOptions: ["Bundled connectivity"],
  },
  {
    id: "elisa-fi",
    name: "Elisa",
    country: "Finland",
    countryCode: "FI",
    description: "Co-location & data center services with named contacts.",
    tags: ["Telco-grade", "Named contacts"],
    links: [
      { label: "Data Center Services", url: "https://yrityksille.elisa.fi/konesalipalvelut" },
    ],
    salesEmail: "info@elisa.fi",
    topologyOptions: ["Colocation"],
    complianceCerts: ["ISO 27001"],
    coolingTypes: ["Air"],
    connectivityOptions: ["Bundled connectivity"],
  },
  // Iceland
  {
    id: "atnorth-is",
    name: "atNorth",
    country: "Iceland",
    countryCode: "IS",
    description: "Build-to-suit and large-scale Nordic footprint — often used for HPC/AI.",
    tags: ["Build-to-suit", "HPC/AI", "Large-scale"],
    links: [
      { label: "Connect with Sales", url: "https://atnorth.com/contact/" },
      { label: "Build-to-Suit", url: "https://atnorth.com/solutions/build-to-suit/" },
    ],
    salesEmail: "sales@atnorth.com",
    topologyOptions: ["Build-to-suit", "Colocation", "Wholesale"],
    complianceCerts: ["ISO 27001", "SOC 2"],
    coolingTypes: ["Free cooling", "Liquid-ready"],
    connectivityOptions: ["Carrier-neutral", "Subsea cables"],
  },
  {
    id: "verne-is",
    name: "Verne",
    country: "Iceland",
    countryCode: "IS",
    description: "Iceland campus positioned for high-performance workloads.",
    tags: ["HPC", "Sustainable", "Iceland campus"],
    links: [
      { label: "Sales Contact", url: "https://verneglobal.com/contact/" },
    ],
    salesEmail: "sales@verneglobal.com",
    topologyOptions: ["Colocation", "Build-to-suit"],
    complianceCerts: ["ISO 27001"],
    coolingTypes: ["Free cooling"],
    connectivityOptions: ["Carrier-neutral", "Subsea cables"],
  },
];

export const distributors: Distributor[] = [
  {
    id: "datacentermap",
    name: "Data Center Map",
    description: "Request Quote form — routes you to matching providers.",
    links: [
      { label: "Request Quote", url: "https://www.datacentermap.com/" },
    ],
  },
  {
    id: "datacenters-com",
    name: "Datacenters.com",
    description: "Run colocation and wholesale RFPs to multiple providers.",
    links: [
      { label: "Colocation Quotes", url: "https://www.datacenters.com/colocation" },
      { label: "Wholesale Entry", url: "https://www.datacenters.com/wholesale" },
    ],
  },
  {
    id: "cloudscene",
    name: "Cloudscene",
    description: "Procurement platform with Procure+ managed sourcing.",
    links: [
      { label: "Marketplace", url: "https://cloudscene.com/market" },
      { label: "Procure+ Service", url: "https://cloudscene.com/procure" },
    ],
  },
  {
    id: "inflect",
    name: "Inflect",
    description: "Marketplace and 'get a quote' workflow for colo/network services.",
    links: [
      { label: "Get Started", url: "https://www.inflect.com/" },
      { label: "Colocation Quoting", url: "https://www.inflect.com/colocation" },
    ],
  },
];

export const countries = [
  { name: "Sweden", code: "SE", flag: "🇸🇪" },
  { name: "Norway", code: "NO", flag: "🇳🇴" },
  { name: "Denmark", code: "DK", flag: "🇩🇰" },
  { name: "Finland", code: "FI", flag: "🇫🇮" },
  { name: "Iceland", code: "IS", flag: "🇮🇸" },
];

export const getProvidersByCountry = (countryName: string) =>
  providers.filter((p) => p.country === countryName);
