/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, ProjectItem, BlogItem, CareerItem, FAQItem } from './types';

export const COMPANY_PROFILE = {
  name: "Dawood Hilal Contracting Est.",
  translatedName: "مؤسسة داود هلال للمقاولات العامة",
  domain: "dawoodhilalalharbi.com",
  tagline: "Building Tomorrow's Saudi Infrastructure with Premium Precision",
  email: "info@dawoodhilalalharbi.com",
  phone: "+966 50 648 8307",
  alternatePhone: "+966 11 405 1234",
  address: "King Abdulaziz Road, Al-Wazarat District, Riyadh 12622, Kingdom of Saudi Arabia",
  branchAddress: "Al Hamra District, Corniche Road, Jeddah 23212, Kingdom of Saudi Arabia",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115915.2285141203!2d46.611728258203105!3d24.687730000000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d48939b%3A0x6083981831412031!2sRiyadh%20Saudi%20Arabia!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
  hours: "Sun - Thu: 8:00 AM - 5:30 PM (Friday & Saturday Closed)",
  vision2030Alignment: "Dawood Hilal Contracting is deeply aligned with the Kingdom's Vision 2030, contributing actively to Giga-Projects, local content development, heavy infrastructure modernization, and providing world-class career growth for Saudi national professionals.",
  stats: {
    yearsOfExperience: 15,
    heavyEquipmentFleet: 220,
    skilledEngineers: 140,
    completedProjects: 85,
    safeManHours: "4.2M+",
    localContentRate: "62%"
  },
  certifications: [
    { title: "ISO 9001:2015", subtitle: "Quality Management System" },
    { title: "ISO 45001:2018", subtitle: "Occupational Health & Safety" },
    { title: "ISO 14001:2015", subtitle: "Environmental Management" },
    { title: "MOMRA Classified", subtitle: "Grade 1 Contractor Status" }
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "general-contracting",
    title: "General Contracting",
    category: "General Construction",
    iconName: "HardHat",
    shortDesc: "End-to-end turnkey engineering, procurement, and construction (EPC) solutions for complex commercial, residential, and corporate developments across Saudi Arabia.",
    longDesc: "Dawood Hilal Contracting offers highly structured, client-focused General Contracting services that transition from initial ground breaking to final handover. Our capabilities span civil engineering, architectural masonry, pre-engineered structural steel assemblies, high-rise framing, and premium interior fits. Backed by an experienced management team, we assume sole-source responsibility, driving tight scheduling, strict budget controls, and premium finish quality.",
    benefits: [
      "Sole Point of Accountability: Streamlined communications and rapid problem-solving",
      "Comprehensive Subcontractor Management: Thoroughly vetted, licensed, and highly skilled trades",
      "Regulatory and Structural Compliance: Flawless local municipality approvals and Saudi Building Code (SBC) compliance",
      "Dynamic Value Engineering: Smart procurement networks yielding high-grade materials at highly competitive rates"
    ],
    process: [
      "Phase 1: Mobilization & Structural Site Layout (Weeks 1-3)",
      "Phase 2: Deep Foundation Systems & Structural Framing (Weeks 4-16)",
      "Phase 3: Building Enclosure & Structural Masonry Works (Weeks 17-26)",
      "Phase 4: Interior MEP & Finishes Integration (Weeks 27-36)",
      "Phase 5: Performance Testing, Commissioning & Turnkey Handover"
    ],
    highlights: [
      "Rigorous adherence to the latest Saudi Building Code standards",
      "Integration of advanced building Information Modeling (BIM) workflows",
      "Dedicated field project managers providing live digital milestone tracking"
    ],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "civil-construction",
    title: "Civil Construction",
    category: "Engineered Structures",
    iconName: "Building",
    shortDesc: "Precise execution of heavy load-bearing concrete superstructures, specialized foundations, retaining schemes, and industrial grade concrete pouring.",
    longDesc: "Our core competence resides in casting heavy-engineered structural concrete frames. We specialize in high-strength concrete mixes fit for the harsh Saudi Arabian climate, specialized post-tensioned slabs, deep pile caps, complex elevator cores, and custom thermal retaining structures. Our expert execution teams operate under microscopic tolerances to withstand dynamic seismic, structural, and environmental loading.",
    benefits: [
      "Advanced thermal cracking mitigation for massive, high-volume concrete pours",
      "High-tolerance formwork systems (both wood & state-of-the-art aluminum modular)",
      "Elite concrete QA/QC testing in accredited local laboratories",
      "Vast in-house inventory of scaffolding systems, structural props, and tower structures"
    ],
    process: [
      "Phase 1: Precision Geo-technical Survey & Soil Remediation",
      "Phase 2: Excavation & Setting Grade Control Benchmarks",
      "Phase 3: Formwork Erection & Leveling Inspections",
      "Phase 4: Steel Reinforcement Placement & Concrete Placement",
      "Phase 5: Wet Curing & Continuous Integrity Diagnostics"
    ],
    highlights: [
      "Specialized in concrete structures with high sulphate-resistant cements",
      "Expert crews for high-elevation casting for corporate structural frames",
      "Strict moisture-retention curing systems customized for desert climates"
    ],
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "infrastructure-projects",
    title: "Infrastructure Projects",
    category: "Civil Works",
    iconName: "Layers",
    shortDesc: "Comprehensive underground utility installations, high-capacity sewage networks, storm drainage, power routing, and wet utility grid systems.",
    longDesc: "Dawood Hilal Contracting is trusted to lay the invisible foundation of Saudi's expanding urban areas and industrial cities. Our infrastructure catalog includes deep sewer trunk lines, high-pressure drinkable water distribution networks, heavy load concrete storm channels, and complex electrical duct banks. We synchronize with national utility standards (including SEC and National Water Company) for seamless grid tie-ins.",
    benefits: [
      "Expertise in deep trenching and safe earth-retaining shoring schemes",
      "Precision laser grading ensuring gravity-flow storm sewer networks",
      "Comprehensive hydro-testing, pressure certifications, and cleaning of piping systems",
      "Experienced dealing with complex existing utilities without structural interruption"
    ],
    process: [
      "Phase 1: Utility Route Sweeping & Ground Penetrating Radar Analysis",
      "Phase 2: Heavy Mechanical Soil Excavation & Custom Trench Bracing",
      "Phase 3: Bedding Preparation & Section Pipe Installation",
      "Phase 4: Joint Welding, Hydro-testing & Integrity Testing",
      "Phase 5: Supervised Compacting, Backfitting & Alignment Restoration"
    ],
    highlights: [
      "Equipped with advanced trench shoring shields to guarantee staff safety",
      "Extensive record of successful municipality utility handover approvals",
      "Experienced with high-density polyethylene (HDPE) thermal welding"
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "industrial-projects",
    title: "Industrial Construction",
    category: "Heavy Industry",
    iconName: "Factory",
    shortDesc: "Heavy foundation systems for industrial equipment, manufacturing warehouses, petrochemical service complexes, and deep silos.",
    longDesc: "Industrial sites demand extreme longevity and absolute compliance with safety protocols. We execute heavy structural sub-structures, equipment foundations subject to continuous engine vibrations, blast walls, specialized logistics warehouses holding thousands of tons of cargo, and structural steel process plants. Our industrial division is trained to execute assignments in active chemical facilities under rigid permits to work (PTW).",
    benefits: [
      "Highly trained site-workers accustomed to strict chemical & petroleum safety protocols",
      "Chemical-resistant chemical coatings and protective dynamic seals",
      "Experience with heavy dynamic machinery foundation design and pouring",
      "Rapid turn-around mobilization to remote industrial cities inside Saudi Arabia"
    ],
    process: [
      "Phase 1: Dynamic Load Earth Analysis & Survey Planning",
      "Phase 2: Specialized Anchor Bolt Setup & Embed Plates Alignment",
      "Phase 3: High-Strength Non-Shrink Grout Casting",
      "Phase 4: Industrial Wall Screening & Metal Deck Installations",
      "Phase 5: Fireproof Testing, HSE Verification & Pre-ops Commissioning"
    ],
    highlights: [
      "Accustomed to working with high structural tolerances for anchor alignment",
      "In-house certified HSE officers assigned to industrial projects",
      "Advanced epoxy concrete floor systems suitable for chemical exposure"
    ],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "mep-services",
    title: "MEP Services",
    category: "Building Systems",
    iconName: "Cpu",
    shortDesc: "Fully integrated Mechanical, Electrical, Plumbing, HVAC control, and international-standard Firefighting system installations.",
    longDesc: "A building is empty without its mechanical and electrical heartbeat. Our MEP team delivers fully centralized HVAC chiller plants, electrical switchgear grids, smart lighting loops, safety low-voltage installations (CAT6, access controls), wet plumbing stacks, and Civil Defense certified fire sprinkler/alarm configurations. We prioritize energy-efficient designs to help clients cut down operational utility expenditures.",
    benefits: [
      "Reduced energy footprint using high-efficiency VAV & variable chiller configurations",
      "Smooth integration with Building Management Systems (BMS) for corporate automation",
      "Compliant with Saudi Civil Defense regulations for immediate building licensing",
      "Zero spatial clashes through pre-construction BIM coordinate testing"
    ],
    process: [
      "Phase 1: Detailed Spatial Coordinate CAD Routing Drawings",
      "Phase 2: First-Fix Conduit Routing, Plumbing Sleeves & Duct Hanging",
      "Phase 3: Chiller Plant, DB Boards & Main Valve Equipment Settlement",
      "Phase 4: Electrical Cable Pulling, Final Plumbing Finishes & Fixtures",
      "Phase 5: Strict Air Balancing, Testing, and Commissioning Processes"
    ],
    highlights: [
      "Elite HVAC duct fabrication facility executing custom high-flow air channels",
      "Engineers certified in NFPA fire protection and safety protocols",
      "Comprehensive building balancing reports provided at contract handover"
    ],
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "road-construction",
    title: "Road Construction",
    category: "Civil Infrastructure",
    iconName: "Milestone",
    shortDesc: "State-of-the-art asphalt highways, internal residential roads paving, custom curbing, site-ingress pavements, and industrial traffic markings.",
    longDesc: "We build connections that span Saudi Arabia. Our paving crews utilize GPS-guided leveling machinery to lay ultra-smooth, long-lasting asphalt roads. Our road engineering solutions guarantee exceptional drainage, structural safety under high axle-weight shipping trucks, reliable asphalt mix compositions suited to thermal expansion, and durable reflective paint profiles for optimal visual clarity.",
    benefits: [
      "High-grade asphalt composition resistant to Saudi extreme summer temperatures",
      "High compaction values protecting roads against premature sinking & rutting",
      "Highly responsive mechanical fleet ensuring rapid road laying",
      "Safe, temporary detours and traffic management control during public paving"
    ],
    process: [
      "Phase 1: Sub-grade Earth Compaction & Moisture Pre-conditioning",
      "Phase 2: Laying Aggregate Base Course to Required Cross-slope",
      "Phase 3: Hot Asphaltic Mix Sprinkling & Leveling Sweeps",
      "Phase 4: Pneumatic Tyre Roller Compaction to Optimal Density",
      "Phase 5: High-Performance Reflective Lane Markings & Signage Setup"
    ],
    highlights: [
      "Excellent subgrade soil density values confirmed by field testing",
      "GPS-guided pavers to deliver exact paving grade layouts",
      "Extensive experience working with high-traffic national highways"
    ],
    image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "earth-works",
    title: "Earth Works & Grading",
    category: "Site Preparation",
    iconName: "Compass",
    shortDesc: "Mass excavation, technical leveling, deep bedrock cutting, backfilling, compaction, and terrain preparation for vast commercial projects.",
    longDesc: "Every stable structure starts inside the dirt. We specialize in macro excavation projects, moving millions of cubic meters of sand and rock with utmost precision. Our services include deep cellar excavation, site grading, technical rock blasting, soil stabilizing, and compaction testing. We prep raw desert terrain into highly stable construction pads ready for concrete load foundations.",
    benefits: [
      "Huge heavy fleet capacity to handle extremely large dirt volume movements rapidly",
      "Highly accurate grade control ensuring minimal excess structural concrete usage",
      "Professional soil stabilization techniques reducing organic settling risk",
      "Environmentally safe dust containment measures near active residential zones"
    ],
    process: [
      "Phase 1: Technical Site Gridding, Surveying, & Spot Leveling",
      "Phase 2: Heavy Mechanical Excavation & Selective Soil Separation",
      "Phase 3: Structural Bed Rock Trenching & Controlled Rock Breaking",
      "Phase 4: Layer-by-Layer Substandard Soil Replacement & Moisture Compaction",
      "Phase 5: Independent Plate-Bearing & Nuclear Density Structural Tests"
    ],
    highlights: [
      "Millions of cubic meters excavated across Saudi desert zones",
      "Equipped with major hydraulic rock hammers and powerful dozers",
      "Daily soil density reports provided by on-site geo-labs"
    ],
    image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "heavy-equipment",
    title: "Heavy Equipment Rental",
    category: "Leasing Solutions",
    iconName: "Truck",
    shortDesc: "Elite leasing of heavy construction fleets including cranes, massive excavators, motor graders, wheel loaders, and site transport vehicles.",
    longDesc: "Dawood Hilal Contracting manages a major technical fleet of modern contracting machinery. Under our rental and leasing division, we provide both long and short-term equipment agreements to support external builders. Every machine is maintained in top condition, certified by third-party inspectors, and operated by highly experienced operators certified by SPSP or Saudi Aramco when demanded.",
    benefits: [
      "Extensively maintained modern fleet translating to minimal on-site repair downtime",
      "Highly trained, certified heavy mechanics and machinery operators provided",
      "Fully customizable short-term or multi-year structural leasing contracts",
      "Swift logistics delivery to mobilize assets directly to client sites"
    ],
    process: [
      "Phase 1: Resource Consultation Mapping Out Construction Requirements",
      "Phase 2: Specific Machinery Safety Auditing & Third-party Certification",
      "Phase 3: Rigorous On-site Logistics Delivery & Operator Orientation",
      "Phase 4: Round-the-clock Emergency Fleet Support & On-site Maintenance",
      "Phase 5: Contract Review, Post-lease Site De-mobilization"
    ],
    highlights: [
      "100% certified plant and machinery meeting Saudi industrial standards",
      "Experienced on-site mobile support mechanics minimizing operational gaps",
      "Comprehensive, flexible leasing models suited to diverse mega-projects"
    ],
    image: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "maintenance",
    title: "Facility Maintenance",
    category: "Preservation",
    iconName: "Wrench",
    shortDesc: "Predictive structural preservation, concrete cosmetic repair, structural waterproofing, and industrial expansion upkeep programs.",
    longDesc: "Over time, heavy-use installations require physical restoration to combat extreme thermal and salt elements. We provide specialized facility preservation and repairing services, structural resin injections to cure concrete wall cracks, heavy load floor sealers, architectural exterior refits, and specialized membrane waterproofing. We safeguard long-term real estate values and structurally stabilize ageing assets.",
    benefits: [
      "Proactive structural maintenance cycles avoiding catastrophic facilities failure",
      "Expert application of high-end chemical resins & specialized waterproof grouts",
      "Minimal disruption to standard working routines in active commercial office grids",
      "Extended physical lifecycle of aging concrete structures by several decades"
    ],
    process: [
      "Phase 1: Deep Ultrasonic & visual inspection structural damage sweeps",
      "Phase 2: Specific localized concrete cleaning & loose cement scaling",
      "Phase 3: High pressure steel rebar rust cleaning & rust inhibitor priming",
      "Phase 4: Polymer-Modified high structural cement plaster & sealer coatings",
      "Phase 5: Waterproof membrane sealing & final visual core integrity logs"
    ],
    highlights: [
      "Specialized teams trained in retrofitting historical structures in Saudi Arabia",
      "Certified application of thermal-insulated external protective barriers",
      "High quality rating on industrial repair assignments"
    ],
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "engineering-solutions",
    title: "Engineering Solutions",
    category: "Support Engineering",
    iconName: "Briefcase",
    shortDesc: "Value engineering, BIM coordination, computer-aided structural drafting, cost planning, and precise site surveying.",
    longDesc: "Great infrastructure is designed in detail before it is cast in concrete. Our supportive engineering office processes complex client files to maximize budget performance. We offer thorough value engineering, identify material alternatives that maintain strength while reducing cost, prepare BIM spatial layouts, survey terrain using laser equipment, and coordinate complex schedules.",
    benefits: [
      "Substantial cost reductions achieved without reducing structural building safety",
      "Extremely accurate material lists reducing environmental and financial waste",
      "Professional BIM modeling to simplify coordination across various construction trades",
      "Certified site surveying preventing costly boundary and level layout errors"
    ],
    process: [
      "Phase 1: Deep evaluation of existing structural blueprints & cost files",
      "Phase 2: Strategic identification of optimization and material alternatives",
      "Phase 3: Generation of comprehensive Value Engineering (VE) structural reports",
      "Phase 4: Detailed drafting of updated CAD files and coordinate grids",
      "Phase 5: Direct site handover and coordination with engineering teams"
    ],
    highlights: [
      "Highly experienced design engineers with extensive local experience",
      "Latest corporate structural CAD, Rivet, and scheduling software",
      "Decisive input during pre-construction planning saving clients millions"
    ],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop"
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "riyadh-metro-civil",
    title: "Riyadh Metro Line 3 Intersect Bridge",
    category: "infrastructure",
    status: "Completed",
    location: "Riyadh, Saudi Arabia",
    year: "2024",
    client: "Arriyadh Development Authority (ADA)",
    duration: "18 Months",
    scopeOfWork: [
      "Specialized excavation of 45,000 m³ of hard limestone rock along busy public thoroughfare",
      "Sinking of 140 solid reinforced concrete cast piers up to 22 meters deep",
      "Precision structural formwork for bridge support pillars",
      "Integrated post-tensioned bridge deck pouring operations executed purely under night conditions",
      "Full utility relocation including high voltage cabling and high pressure water lines"
    ],
    highlights: [
      "Completed 15 days ahead of schedule to minimize traffic disturbance on Riyadh main arteries",
      "Zero safety incidents recorded over 450,000 active site man-hours",
      "100% compliance with Saudi transit structural guidelines"
    ],
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "neom-staff-housing",
    title: "NEOM Community 2 Executive Housing Foundations",
    category: "civil",
    status: "Completed",
    location: "NEOM Zone, Saudi Arabia",
    year: "2025",
    client: "NEOM Development Partners",
    duration: "12 Months",
    scopeOfWork: [
      "Mass soil stabilization and earth grading of over 110,000 m² of coastal desert layout",
      "Excavation and casting of structural raft foundations for 180 executive residential villas",
      "Installation of integrated water treatment underground systems and solar grid connections",
      "Applying advanced structural thermal insulation wraps suitable for coastal desert climates"
    ],
    highlights: [
      "Developed under extreme environment requirements with 98% recycled construction materials",
      "Fast mobilized equipment and crews to remote Neom work sector within 7 days of contract award",
      "Lauded by clients for excellent layout accuracy"
    ],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "jubail-chemical-warehouse",
    title: "Jubail Petrochemical Polymer Logistics Warehouse",
    category: "industrial",
    status: "Completed",
    location: "Jubail Industrial City, Saudi Arabia",
    year: "2023",
    client: "Saudi Industrial Development Fund (SIDF)",
    duration: "14 Months",
    scopeOfWork: [
      "Comprehensive erection of 8,500 m² pre-engineered heavy structural steel layout",
      "Casting of ultra-flat, high-tolerance industrial concrete floor styled with liquid densifiers",
      "Installation of specialized explosion-proof industrial lightning and sprinkler systems",
      "Erection of heavy blast-resistant concrete dividing walls"
    ],
    highlights: [
      "Achieved FM Global high-rating structural certification for warehouse fire rating",
      "Floor concrete flatness exceeded FM Class 1 specifications supporting high-rack forklifts",
      "HSE teams met Jubail Industrial safety rules comprehensively"
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "dammam-coastal-highway",
    title: "Dammam Coastal Loop Highway Expansion",
    category: "roads",
    status: "Completed",
    location: "Dammam, Eastern Province",
    year: "2024",
    client: "Ministry of Transport, Saudi Arabia",
    duration: "20 Months",
    scopeOfWork: [
      "Six-lane highway widening across 12 kilometers of coastal sand terrain",
      "Laying of high-density subgrade soils and thermal-graded premium asphalt layer",
      "Erection of 8 kilometers of concrete Jersey safety barriers and structural storm drainage pipes",
      "Application of high-visibility thermoplastic lane markings"
    ],
    highlights: [
      "Utilized custom polymer-modified asphalt to withstand heavy industrial shipping truck counts",
      "Managed active 45,000 daily traffic cars safely with zero collisions recorded",
      "Excellent elevation grade values ensuring swift coastal storm runoffs"
    ],
    image: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "riyadh-commercial-tower-mep",
    title: "Riyadh Heights Corporate Headquarters MEP Integration",
    category: "mep",
    status: "Completed",
    location: "Riyadh, Saudi Arabia",
    year: "2025",
    client: "Dar Al Arkan Real Estate",
    duration: "16 Months",
    scopeOfWork: [
      "Turnkey installation of dual 1200-ton water chiller AC plants with secondary VAV terminal distribution",
      "Installation of main electrical boards, emergency back-up diesel generator hubs, and busbar links",
      "Comprehensive building-wide Civil Defense certified pre-action dry and wet sprinkler configurations",
      "Installation of low-voltage networks, fiber lines, and automatic IP access controls"
    ],
    highlights: [
      "Integrated full BMS automation resulting in a certified 22% building energy reduction score",
      "Achieved full Civil Defense commissioning licensing on the very first inspection attempt",
      "Smooth coordination with main civil contractor avoiding physical routing overlaps"
    ],
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "king-abdullah-port-earthworks",
    title: "King Abdullah Port Logistics Hub Earthmoving & Grading",
    category: "general",
    status: "Completed",
    location: "Rabigh, Saudi Arabia",
    year: "2023",
    client: "King Abdullah Port Authority",
    duration: "10 Months",
    scopeOfWork: [
      "Vast mass excavation of 320,000 m³ of coastal sands and salt flats",
      "Extensive moisture control, soil replacement, and layer-by-layer subgrade compaction",
      "Slope stabilization and grading of container storage yards to support mega-cranes",
      "Installation of coastal storm sewer drain mains"
    ],
    highlights: [
      "Maintained rapid logistics schedule, shifting an average of 4,500 m³ of soil daily",
      "Achieved 98% modified Procter density compaction values across all container yards",
      "Highly praised by terminal engineers for excellent flat grading"
    ],
    image: "https://images.unsplash.com/photo-1574122812852-3d17a7218cbd?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "qassim-water-drainage",
    title: "Al-Qassim Municipality Strategic Storm Sewer Grid Unit",
    category: "infrastructure",
    status: "In Progress",
    location: "Al-Qassim Region, Saudi Arabia",
    year: "2026",
    client: "Ministry of Municipal and Rural Affairs (MOMRA)",
    duration: "24 Months (Ongoing)",
    scopeOfWork: [
      "Excavation and trenching of 18 kilometers of deep storm trunk lines",
      "Installation of large-diameter 2500mm high-density concrete runoff pipelines",
      "Construction of 140 modular reinforced concrete junction manholes and collection wetwells",
      "Restoration of sliced urban road pavements and secondary sewer lines"
    ],
    highlights: [
      "Executing deep micro-tunneling under continuous urban zones without building settling",
      "Project on-track, currently hitting 72% milestone within schedule parameters",
      "Utilizing top-tier safety shoring systems to address soft soil issues"
    ],
    image: "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?q=80&w=800&auto=format&fit=crop"
  }
];

export const INDUSTRIES_DATA = [
  {
    title: "Oil & Gas sector infrastructure",
    iconName: "Flame",
    description: "Executing complex sub-surface civil works, blast-resistant structures, and utility networks for major petroleum and mining companies in specialized Eastern Province fields."
  },
  {
    title: "Public Infrastructure & Municipalities",
    iconName: "Globe",
    description: "Partnering with government bodies such as MOMRA, Ministry of Transport, and local municipalities to deliver reliable sewage networks, roads, bridges, and logistics terminals."
  },
  {
    title: "Commercial & Corporate Real Estate",
    iconName: "Building2",
    description: "Providing premium general contracting, high-rise structural civil frames, and complex HVAC/mechanical installations for offices, shopping districts, and logistics terminals."
  },
  {
    title: "Industrial Cities & Logistics Zones",
    iconName: "Activity",
    description: "Developing robust warehousing, heavy dynamic equipment beds, chemical-resistant slabs, and broad distribution yards in cities like Jubail, Yanbu, and Riyadh Industrial Parks."
  }
];

export const BLOG_DATA: BlogItem[] = [
  {
    id: "saudi-vision-2030-infrastructure",
    title: "Saudi Vision 2030 and the Future of Infrastructure",
    excerpt: "Deep analysis into how the Kingdom's Giga-Projects are re-shaping general contracting standards and driving digital BIM coordination across Saudi Arabia.",
    content: "## How Saudi Vision 2030 is Transforming General Contracting\n\nHistorically, the Saudi Arabian contracting sector operated under traditional, labor-heavy workflows. However, the rise of Giga-Projects like NEOM, Qiddiya, and POSITI has changed this. It has shifted construction into a high-technology, safety-critical, and highly modern industry.\n\n### The Impact of Giga-Projects on Contractor Standards\n\nTo bid and execute these projects successfully, contractors must meet strict requirements:\n\n1.  **Strict Digital Integration (BIM)**: Building Information Modeling (BIM) is no longer optional. It is essential for managing architectural, civil, and mechanical dimensions without errors.\n2.  **Safety as the Ultimate Goal**: High global safety and health standards are strictly applied across all sites, reducing the occurrence of major incidents. \n3.  **High Local Content Targets**: Contractors are evaluated based on their commitment to purchasing local Saudi materials and hiring local national engineers.\n\n### Embracing Modular Construction and Clean Practices\n\nModern projects prioritize rapid on-site assembly over slow on-site casting. Building segments are cast in high-security, climate-shielded factories and brought to the site for rapid installation. This helps avoid construction waste, improves quality and strength, and keeps project delivery speed exceptionally fast.\n\nAt **Dawood Hilal Contracting**, we have aligned our internal operations with these modernized standards, establishing a highly advanced design office and heavy construction fleets to reliably build the infrastructure of tomorrow's Saudi Arabia.",
    category: "Saudi Industry Growth",
    date: "May 10, 2026",
    author: "Eng. Dawood Hilal Al-Harbi",
    readingTime: "5 Min Read",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    tags: ["Vision 2030", "NEOM", "BIM", "Saudi Infrastructure"],
    tableOfContents: ["Giga-Projects Impact", "BIM Shift", "Modular Construction", "Alignment Initiatives"]
  },
  {
    id: "thermal-issues-concrete-pouring",
    title: "Concrete Pouring Protocols in Extreme Desert Environments",
    excerpt: "An in-depth guide on structural polymer mixes and thermal control curing to prevent cracking in structural concrete under high desert heat.",
    content: "## Beating the Heat: Concrete Pouring in the Saudi Summer\n\nExecuting massive concrete pours in climates averaging above 45°C requires precise engineering. If concrete cures too quickly due to high temperature, the water component evaporates prematurely. This results in visual cracks, structural weak points, and a shorter lifecycle for load-bearing pillars.\n\n### Key Protocols for Successful Hot-Weather Concrete Pours\n\n*   **Nighttime Concrete Pouring Operations**: Scheduling concrete casting works between 9 PM and 4 AM when ambient air temperatures are significantly lower. This helps reduce physical thermal stress on the setting concrete.\n*   **Utilizing Crushed Ice in Pre-mix Aggregates**: Replacing standard concrete mixing water with flaked ice to bring down the fresh concrete's temperature below 30°C at placement.\n*   **Liquid Retarders and Admixtures**: Adding specialized chemical plasticizers to slow down hydration cycles safely, giving crews enough time to lay and compact the mix.\n*   **Continuous Moisture-Retention Curing**: Utilizing specialized heavy hessian sheets kept moist around-the-clock with automatic water spray systems for at least 7 consecutive days.\n\nBy strictly applying these certified measures on projects like the **Riyadh Heights Corporate Headquarters foundation**, our team continues to maintain top concrete compressive strengths without surface shrinkage or micro-fractures.",
    category: "Engineering Solutions",
    date: "April 18, 2026",
    author: "QC Manager, Eng. Ahmed Salem",
    readingTime: "7 Min Read",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=800&auto=format&fit=crop",
    tags: ["Civil Engineering", "Concrete Curing", "QC QA", "Hot Weather Pouring"],
    tableOfContents: ["Summer Heat Challenges", "Ice Pre-mix Method", "Curing Protocols", "Case Review"]
  },
  {
    id: "zero-accident-culture-hse",
    title: "Building a Deep 'Zero-Accident' Safety Culture",
    excerpt: "A detailed review of ISO 45001:2018 guidelines and on-site rules applied by Dawood Hilal Contracting with over 4.2 million safe man-hours.",
    content: "## Safety First: How We Achieve Zero Lost-Time Injuries (LTI)\n\nIn heavy civil construction and deep vertical site excavation, safety is a crucial operational goal. At Dawood Hilal Contracting, our safety record of over 4.2 million safe man-hours is built on high on-site commitment, rigorous worker training, and specialized safety gear.\n\n### The Pillars of Our On-site Safety Strategy\n\n1.  **Comprehensive Toolbox Talks**: Every day starts with a brief safety session matching the daily work. Whether it involves deep trenching, heavy cranes, or electrical wiring, risks are assessed beforehand.\n2.  **Permit-to-Work (PTW) Control**: For high-risk tasks such as crane lifts, deep excavations, and working in tight spaces, we require written safety approvals.\n3.  **Strict Compliance with Proper PPE**: Correct and certified safety gear must be worn by all staff. This is verified by our field safety officers.\n4.  **Active Near-Miss Tracking**: We encourage site workers to report minor safety concerns immediately before they turn into real site accidents.\n\n### ISO 45001:2018 Certified Management\n\nOur safety systems are regularly audited by third-party groups, confirming our alignment with global health and safety guidelines. By looking after our workforce, we ensure consistent project quality and execution speed, protecting project budgets and client schedules.",
    category: "Safety & Quality",
    date: "March 24, 2026",
    author: "HSE Director, Eng. Tariq Al-Otaibi",
    readingTime: "4 Min Read",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop",
    tags: ["HSE Compliance", "ISO 45001", "Zero LTI", "Site Safety"],
    tableOfContents: ["HSE Culture Principles", "Permit Protocols", "Hessian Safety Standards", "ISO Audits"]
  }
];

export const CAREERS_DATA: CareerItem[] = [
  {
    id: "senior-civil-engineer",
    title: "Senior Civil Site Engineer",
    department: "Civil Projects Division",
    location: "Riyadh Office / Site",
    type: "Full-time",
    experience: "8 - 12 Years inside Saudi Contracting",
    description: [
      "Manage all day-to-day civil concrete, excavation, and structural setting files across active Riyadh urban sites.",
      "Liaise with client engineering teams, municipal inspectors, and third-party laboratories resolving technical spatial disputes.",
      "Prepare concrete casting plans, verify formwork structural stability, and ensure exact steel layout alignment.",
      "Review site shop drawings and authorize material requisitions based on design specifications."
    ],
    requirements: [
      "Bachelor's Degree in Civil Engineering from a recognized university.",
      "Active membership in the Saudi Council of Engineers (SCE) is a strict requirement.",
      "Strong background in high-rise building frames or major infrastructure civil casting.",
      "Fluent verbal and written communication in English; bilingual proficiency in Arabic is a significant advantage."
    ]
  },
  {
    id: "hse-engineer-officer",
    title: "On-Site HSE & Safety Officer",
    department: "Health, Safety & Environment",
    location: "NEOM Sector Site",
    type: "Full-time",
    experience: "5+ Years",
    description: [
      "Implement construction site HSE programs in absolute compliance with ISO 45001:2018 standards and client safety guidelines.",
      "Conduct daily physical hazardous surveys, manage site PTW documentation, and supervise safe scaffolding erection.",
      "Deliver site safety briefings and lead accident investigation reports.",
      "Coordinate with NEOM safety inspectors to ensure continuous compliance with local environmental guidelines."
    ],
    requirements: [
      "NEBOSH IGC Certificate is a mandatory prerequisite constraint for this listing.",
      "SPSP or Osha-certified instructor status preferred.",
      "Prior experienced dealing with safety on heavy excavation or remote sand work projects.",
      "Excellent communication and command of safety terminology."
    ]
  },
  {
    id: "mep-qaqc-engineer",
    title: "MEP QA/QC Specialist",
    department: "Quality Assurance Division",
    location: "Jeddah Office",
    type: "Contract",
    experience: "6+ Years",
    description: [
      "Establish and execute thorough MEP inspection test plans (ITPs) across active facility renovation projects.",
      "Perform line-balancing inspections, witness dynamic HVAC water pressure diagnostics, and verify Civil Defense electrical setups.",
      "Prepare extensive quality logs, manage non-conformance reports, and coordinate concrete grounding tests."
    ],
    requirements: [
      "Degree in Mechanical or Electrical Engineering.",
      "Expert understanding of SASO standards, international NFPA regulations, and general plumbing guidelines.",
      "Proven history of successful civil defense project approvals inside the Western Province.",
      "Familiar with Autodesk BIM spatial coordinate testing."
    ]
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: "Do you have MOMRA Grade Classification and ISO Certifications?",
    answer: "Yes, Dawood Hilal Contracting is classified as a Grade 1 contractor by the Ministry of Municipal and Rural Affairs (MOMRA). We also maintain active certifications for ISO 9001:2015 (Quality), ISO 45001:2018 (Safety), and ISO 14001:2015 (Environment)."
  },
  {
    question: "How fast can you mobilize heavy machinery to remote sites?",
    answer: "With our specialized logistics team and a fleet of over 220 heavy machines, we can mobilize earthmoving and site equipment to key hubs (such as Riyadh, Dammam, Jeddah) within 48-72 hours, and to remote development zones (such as NEOM) within a week in most cases."
  },
  {
    question: "Do you offer complete Value Engineering services?",
    answer: "Yes. Our support engineering group works closely with clients' initial layouts to optimize details. We find cost-saving material alternatives and coordinate structural layouts using BIM, reducing project budgets without sacrificing safety."
  },
  {
    question: "Are your site crews certified for Aramco or petrochemical projects?",
    answer: "Yes, we maintain highly specialized teams including certified HSE officers and equipment operators. They are well-trained to work under strict Permit-to-Work (PTW) protocols in chemical complexes and sensitive zones."
  }
];

export const SEO_CONFIG = {
  metaTitle: "Dawood Hilal Contracting | Premium Saudi Arabia Infrastructure & Civil Contractor",
  metaDesc: "Dawood Hilal Contracting (dawoodhilalalharbi.com) is a Grade 1 MOMRA certified multi-discipline contractor in Saudi Arabia. Specializing in civil works, infrastructure, industrial engineering, roads, MEP, and heavy plant leasing.",
  keywords: "Dawood Hilal Al-Harbi, Dawood Hilal Contracting, Saudi construction, Riyadh contractor, civil contracting Saudi, NEOM contractor, infrastructure Saudi, MEP Riyadh, Saudi Vision 2030 builders, heavy machinery hire Saudi",
  ogType: "website",
  ogUrl: "https://dawoodhilalalharbi.com",
};
