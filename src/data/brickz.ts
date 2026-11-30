export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortDesc: string;
  description: string;
  bullets: string[];
  image: string;
  detailImage: string;
  category: string;
  highlights: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "Residential" | "Commercial" | "Industrial" | "Civil Works" | "Renovation";
  location: string;
  client: string;
  year: string;
  area: string;
  value: string;
  image: string;
  gallery: string[];
  summary: string;
  challenge: string;
  solution: string;
  features: string[];
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  experience: string;
  email: string;
  phone: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
  quote: string;
  tags: string[];
}

export interface ProductItem {
  slug: string;
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  sku: string;
  inStock: boolean;
  image: string;
  description: string;
  specs: { label: string; value: string }[];
}

export interface PricingPlan {
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  featured?: boolean;
  features: string[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  topic: string;
  rating: number;
  quote: string;
  avatar: string;
}

export interface IndustryItem {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  projectsCount: string;
}

export const SITE_INFO = {
  name: "MyBricz",
  tagline: "Smart Construction & Engineering",
  phone: "+2 747 642 3300",
  email: "support@mybricz.pro",
  hours: "Mon – Sat: 8:00 AM – 6:30 PM",
  address: "450 Lexington Ave, Suite 1200, New York, NY 10017",
  logoDark: "/images/mybricz-logo-dark.svg",
  logoLight: "/images/mybricz-logo-light.svg",
  footerLogo: "/images/mybricz-logo-light.svg",
  favicon: "/images/mybricz-favicon.svg",
};

export const HERO_SLIDES = [
  {
    badge: "Smart Construction Solutions",
    title: "Built With Strength and Precision",
    subtitle:
      "We combine architectural vision, modern engineering, and disciplined execution to deliver commercial, residential, and civil landmarks on time.",
    ctaLabel: "Service Request",
    ctaHref: "/contact-us",
    secondaryLabel: "Explore Projects",
    secondaryHref: "/projects",
    image: "/images/brickz/slider_00001.jpg",
  },
  {
    badge: "Modern Architectural Engineering",
    title: "Built Modern Excellence and Precision",
    subtitle:
      "From structural steelwork to turnkey sustainable developments, Brickz delivers uncompromising quality across every square foot.",
    ctaLabel: "Get Free Quote",
    ctaHref: "/appointment",
    secondaryLabel: "Our Services",
    secondaryHref: "/services",
    image: "/images/brickz/slider_0002.jpg",
  },
];

export const HERO_HIGHLIGHTS = [
  {
    number: "01",
    title: "Quality Workmanship",
    desc: "Precision structural execution backed by ISO-certified QA inspections at every milestone.",
  },
  {
    number: "02",
    title: "Project Management",
    desc: "End-to-end BIM scheduling, transparent cost tracking, and zero-surprise handovers.",
  },
  {
    number: "03",
    title: "Certified Professionals",
    desc: "Licensed civil engineers, architects, and OSHA-certified site supervisors.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "general-contracting",
    number: "01",
    title: "General Contracting",
    category: "Core Construction",
    shortDesc:
      "Full-scope construction delivery from site mobilization and procurement through final commissioning.",
    description:
      "Our General Contracting division manages every trade, supplier, permit, and safety protocol under a single point of accountability. We coordinate complex multi-disciplinary schedules so your project stays on budget and ahead of critical milestones.",
    bullets: [
      "Tailored Business Strategies",
      "Industry-Specific Expertise",
      "Transparent Cost & Schedule Control",
    ],
    image: "/images/brickz/s-b-s-img001.jpg",
    detailImage: "/images/brickz/ser_detail_01.jpg",
    highlights: [
      {
        title: "Single-Source Accountability",
        text: "Dedicated project directors oversee procurement, trade coordination, and municipal inspections.",
      },
      {
        title: "Strict Safety Compliance",
        text: "Zero-incident jobsite culture powered by daily toolbox talks and OSHA-certified leadership.",
      },
      {
        title: "Value Engineering",
        text: "Proactive material and structural alternatives that optimize lifecycle cost without compromising durability.",
      },
    ],
    faqs: [
      {
        q: "How early should we engage Brickz for general contracting?",
        a: "Engaging us during schematic design allows our estimators to run constructability reviews and lock in accurate pricing before groundbreak.",
      },
      {
        q: "Do you handle permits and municipal inspections?",
        a: "Yes. We manage all building permits, zoning clearances, utility tie-ins, and final occupancy certifications.",
      },
    ],
  },
  {
    slug: "planning-design-build",
    number: "02",
    title: "Planning, Design & Build",
    category: "Integrated Delivery",
    shortDesc:
      "Unified architecture, structural engineering, and construction under one collaborative contract.",
    description:
      "By uniting architects, structural engineers, and builders from day one, our Design-Build model eliminates handoff friction, accelerates schedules by up to 30%, and aligns architectural ambition with real-world buildability.",
    bullets: [
      "3D BIM Clash Detection",
      "Integrated Architectural Planning",
      "Fast-Track Phased Delivery",
    ],
    image: "/images/brickz/tab_01.jpg",
    detailImage: "/images/brickz/ser_detail_02.jpg",
    highlights: [
      {
        title: "Unified Design & Costing",
        text: "Real-time cost modeling alongside architectural drawings prevents budget overruns.",
      },
      {
        title: "BIM & Digital Twins",
        text: "Full 3D coordination across MEP, structural steel, and architectural envelopes.",
      },
      {
        title: "Accelerated Timelines",
        text: "Early foundation and steel packages start while interior finishes are finalized.",
      },
    ],
    faqs: [
      {
        q: "What is the main advantage of Design-Build over traditional bidding?",
        a: "One unified team is accountable for both design and construction, dramatically reducing change orders and compressing total delivery time.",
      },
    ],
  },
  {
    slug: "renovation-remodeling",
    number: "03",
    title: "Renovation & Remodeling",
    category: "Modernization",
    shortDesc:
      "Adaptive reuse, structural upgrades, and high-end interior transformations for existing assets.",
    description:
      "We breathe new life into commercial headquarters, heritage buildings, and residential estates. Our renovation specialists execute complex structural retrofits, seismic upgrades, and modern facade overhauls with minimal disruption.",
    bullets: [
      "Structural & Facade Modernization",
      "Occupied-Space Phasing",
      "Energy & LEED Retrofits",
    ],
    image: "/images/brickz/tab_02.jpg",
    detailImage: "/images/brickz/project_reno_01.jpg",
    highlights: [
      {
        title: "Zero-Disruption Phasing",
        text: "Dust containment, off-hours logistics, and clean work zones for occupied buildings.",
      },
      {
        title: "Structural Diagnostics",
        text: "Non-destructive testing and laser scanning ensure exact fit-up with existing framing.",
      },
      {
        title: "High-Efficiency Upgrades",
        text: "Modern HVAC, glazing, and smart lighting systems that lower operating costs.",
      },
    ],
    faqs: [
      {
        q: "Can Brickz renovate our facility while operations continue?",
        a: "Yes. We design phased construction plans with isolated access corridors so your staff and tenants stay safe and productive.",
      },
    ],
  },
  {
    slug: "project-management",
    number: "04",
    title: "Project Management",
    category: "Advisory & Control",
    shortDesc:
      "Rigorous schedule, budget, risk, and quality governance for capital construction programs.",
    description:
      "Our Project Management professionals act as an extension of your ownership team—bringing institutional rigor to procurement, contractor oversight, cash-flow forecasting, and executive milestone reporting.",
    bullets: [
      "Earned-Value Cost Tracking",
      "Risk & Quality Assurance",
      "Executive Dashboard Reporting",
    ],
    image: "/images/brickz/tab_03.jpg",
    detailImage: "/images/brickz/ser_detail_01.jpg",
    highlights: [
      {
        title: "Critical Path Governance",
        text: "Weekly look-ahead schedules keep long-lead materials and trade crews synchronized.",
      },
      {
        title: "Contract & Claims Protection",
        text: "Clear documentation, submittal tracking, and rigorous change-order auditing.",
      },
      {
        title: "Commissioning & Closeout",
        text: "Comprehensive punch-list verification, O&M manuals, and warranty handoffs.",
      },
    ],
    faqs: [
      {
        q: "Do you provide owner's representation on third-party builds?",
        a: "Yes. We represent developers and enterprise owners to monitor budgets, schedules, and contractor compliance.",
      },
    ],
  },
  {
    slug: "structural-civil-works",
    number: "05",
    title: "Structural & Civil Works",
    category: "Heavy Civil",
    shortDesc:
      "Deep foundations, reinforced concrete cores, bridges, roadways, and utility infrastructure.",
    description:
      "Engineered for generational durability, our Structural & Civil Works division delivers heavy concrete structures, steel superstructures, earthworks, stormwater drainage, and municipal transit corridors.",
    bullets: [
      "Deep Foundations & Piling",
      "Post-Tensioned Concrete & Steel",
      "Roadways & Utility Corridors",
    ],
    image: "/images/brickz/tab_04.jpg",
    detailImage: "/images/brickz/ser_detail_02.jpg",
    highlights: [
      {
        title: "Geotechnical Precision",
        text: "Engineered shoring, dewatering, and foundation systems suited to complex soil profiles.",
      },
      {
        title: "Heavy Fleet & Self-Perform",
        text: "In-house concrete and structural crews guarantee schedule certainty on critical paths.",
      },
      {
        title: "Environmental Stewardship",
        text: "Erosion control, recycled aggregates, and low-carbon concrete mixes.",
      },
    ],
    faqs: [
      {
        q: "What scale of civil infrastructure do you execute?",
        a: "We deliver everything from commercial site development and retaining walls to arterial highways and bridge approaches.",
      },
    ],
  },
  {
    slug: "finishing-services",
    number: "06",
    title: "Finishing Services",
    category: "Architectural Craft",
    shortDesc:
      "Precision architectural millwork, curtain-wall glazing, acoustic systems, and bespoke surfaces.",
    description:
      "The final 10% defines how a space feels for decades. Our Finishing Services team brings master craftsmanship to stone masonry, custom millwork, architectural metals, specialty flooring, and turnkey interior fit-outs.",
    bullets: [
      "Architectural Millwork & Stone",
      "Curtain Wall & Glazing",
      "Turnkey Commercial Fit-Outs",
    ],
    image: "/images/brickz/tab_05.jpg",
    detailImage: "/images/brickz/project_reno_03.jpg",
    highlights: [
      {
        title: "Master Artisans",
        text: "Specialized finish trades dedicated to mill-precision tolerances and seamless joints.",
      },
      {
        title: "Curated Material Sourcing",
        text: "Direct partnerships with global quarries, architectural timber mills, and facade fabricators.",
      },
      {
        title: "White-Glove Handover",
        text: "Detailed lighting, acoustic, and surface inspections before keys are turned over.",
      },
    ],
    faqs: [
      {
        q: "Can you match custom architectural specifications?",
        a: "Absolutely. We produce physical mockups and material submittals for architect sign-off prior to installation.",
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "sustainable-pathway",
    title: "Sustainable Pathway",
    category: "Civil Works",
    location: "Austin, TX",
    client: "Metro Green Transit Authority",
    year: "2025",
    area: "145,000 sq ft",
    value: "$18.4M",
    image: "/images/brickz/project_1.jpg",
    gallery: ["/images/brickz/project_1.jpg", "/images/brickz/project_6.jpg", "/images/brickz/project_9.jpg"],
    summary: "A 4.2-mile pedestrian and light-transit greenway integrating permeable concrete, solar canopies, and reinforced steel footbridges.",
    challenge: "Constructing across an active floodplain while preserving native riparian ecosystems and keeping adjacent commuter arteries open.",
    solution: "Precast modular bridge segments were craned in during overnight windows, paired with bio-retention swales that capture 95% of stormwater runoff.",
    features: ["LEED Gold Infrastructure", "Precast Modular Steel Bridges", "Solar-Integrated Lighting", "Zero-Runoff Stormwater System"],
  },
  {
    slug: "green-view-housing",
    title: "Green View Housing",
    category: "Residential",
    location: "Portland, OR",
    client: "Cascadia Living Group",
    year: "2025",
    area: "210,000 sq ft",
    value: "$32.0M",
    image: "/images/brickz/project_2.jpg",
    gallery: ["/images/brickz/project_2.jpg", "/images/brickz/project_3.jpg", "/images/brickz/project_4.jpg"],
    summary: "A 180-unit multi-family residential enclave built with mass-timber accents, triple-glazed facades, and rooftop community gardens.",
    challenge: "Meeting Net-Zero Energy targets while maintaining competitive per-unit construction costs.",
    solution: "Hybrid concrete-podium and cross-laminated timber (CLT) framing cut structural erection time by 7 weeks and lowered embodied carbon by 41%.",
    features: ["Net-Zero Ready Envelope", "Hybrid CLT + Concrete Structure", "EV-Ready Underground Garage", "Acoustic Floor Assemblies"],
  },
  {
    slug: "sunrise-residency",
    title: "Sunrise Residency",
    category: "Residential",
    location: "Miami, FL",
    client: "Solstice Developments",
    year: "2025",
    area: "320,000 sq ft",
    value: "$54.5M",
    image: "/images/brickz/project_3.jpg",
    gallery: ["/images/brickz/project_3.jpg", "/images/brickz/project_5.jpg", "/images/brickz/project_2.jpg"],
    summary: "A 22-story coastal residential tower featuring hurricane-rated curtain walls, cantilevered sky terraces, and resort-grade amenities.",
    challenge: "High coastal wind loads and marine-grade corrosion exposure required specialized foundation and facade engineering.",
    solution: "Deep augered cast-in-place piles anchored into limestone bedrock, combined with marine-anodized aluminum and impact-laminated glass.",
    features: ["Category-5 Impact Glazing", "Post-Tensioned Concrete Slabs", "Smart Building Automation", "Infinity Pool Deck"],
  },
  {
    slug: "harmony-homes",
    title: "Harmony Homes",
    category: "Residential",
    location: "Denver, CO",
    client: "Front Range Communities",
    year: "2024",
    area: "165,000 sq ft",
    value: "$24.8M",
    image: "/images/brickz/project_4.jpg",
    gallery: ["/images/brickz/project_4.jpg", "/images/brickz/project_7.jpg", "/images/brickz/project_1.jpg"],
    summary: "Contemporary townhome community designed around walkable courtyards, geothermal heating, and architectural brick facades.",
    challenge: "Delivering 64 bespoke residences simultaneously across steep terrain with strict winter weather windows.",
    solution: "Panelized wall assemblies fabricated off-site enabled rapid dry-in before winter snowfall, keeping finish trades on schedule.",
    features: ["Geothermal Radiant Heating", "Architectural Brick & Cedar", "Panelized Rapid Framing", "Central Community Pavilion"],
  },
  {
    slug: "oceanview-residences",
    title: "Oceanview Residences",
    category: "Commercial",
    location: "San Diego, CA",
    client: "Pacific Crest Hospitality",
    year: "2025",
    area: "280,000 sq ft",
    value: "$48.2M",
    image: "/images/brickz/project_5.jpg",
    gallery: ["/images/brickz/project_5.jpg", "/images/brickz/project_8.jpg", "/images/brickz/project_3.jpg"],
    summary: "Mixed-use waterfront hospitality and retail destination featuring panoramic atrium lobbies and seismic base isolation.",
    challenge: "Strict coastal commission height limits and seismic zone 4 engineering requirements.",
    solution: "Engineered a ductile concrete shear-wall core with sunken two-level parking and expansive double-height retail frontage.",
    features: ["Seismic Zone 4 Engineered", "Double-Height Retail Plaza", "Acoustic Luxury Suites", "Rooftop Solar Microgrid"],
  },
  {
    slug: "progress-corridor",
    title: "Progress Corridor",
    category: "Civil Works",
    location: "Chicago, IL",
    client: "Midwest Infrastructure Partners",
    year: "2024",
    area: "410,000 sq ft",
    value: "$67.0M",
    image: "/images/brickz/project_6.jpg",
    gallery: ["/images/brickz/project_6.jpg", "/images/brickz/project_9.jpg", "/images/brickz/project_10.jpg"],
    summary: "Major arterial interchange reconstruction including two composite steel overpasses, smart traffic telemetry, and utility relocation.",
    challenge: "Maintaining 80,000 daily vehicle movements through the work zone with zero unscheduled lane closures.",
    solution: "Phased traffic-shift engineering and accelerated bridge construction (ABC) techniques finished the interchange 3 months early.",
    features: ["Accelerated Bridge Construction", "Smart ITS Telemetry", "High-Performance Concrete Deck", "Full Utility Modernization"],
  },
  {
    slug: "shapla-housing",
    title: "Shapla Housing",
    category: "Commercial",
    location: "New York, NY",
    client: "Metroline Properties",
    year: "2025",
    area: "195,000 sq ft",
    value: "$39.6M",
    image: "/images/brickz/project_7.jpg",
    gallery: ["/images/brickz/project_7.jpg", "/images/brickz/project_11.jpg", "/images/brickz/project_12.jpg"],
    summary: "Urban mixed-use complex pairing ground-floor retail galleries with 12 floors of contemporary Class-A living and co-working.",
    challenge: "Zero-lot-line urban infill site adjacent to historic masonry structures and active subway tunnels.",
    solution: "Real-time vibration monitoring, secant-pile shoring, and just-in-time vertical crane logistics ensured zero impact on neighbors.",
    features: ["Zero-Lot-Line Urban Infill", "Acoustic Isolation Mounting", "Class-A Co-Working Hub", "Green Roof Terrace"],
  },
  {
    slug: "eco-build-initiative",
    title: "Eco Build Initiative",
    category: "Industrial",
    location: "Seattle, WA",
    client: "Nordic CleanTech Manufacturing",
    year: "2025",
    area: "360,000 sq ft",
    value: "$51.0M",
    image: "/images/brickz/project_8.jpg",
    gallery: ["/images/brickz/project_8.jpg", "/images/brickz/project_10.jpg", "/images/brickz/project_12.jpg"],
    summary: "Next-generation automated logistics and clean-energy manufacturing campus with 40-foot clear-span steel bays.",
    challenge: "Super-flat floor tolerances (FF75/FL50) required for autonomous robotic forklifts across a 360,000 sq ft slab.",
    solution: "Laser-screeded fiber-reinforced concrete pours with controlled curing achieved FF82 flatness on first inspection.",
    features: ["Super-Flat Robotic Slab", "40ft Clear-Span Steel", "2.4MW Rooftop Solar Array", "LEED Platinum Certified"],
  },
  {
    slug: "urban-nest-project",
    title: "Urban Nest Project",
    category: "Renovation",
    location: "Boston, MA",
    client: "Beacon Architectural Trust",
    year: "2025",
    area: "128,000 sq ft",
    value: "$27.5M",
    image: "/images/brickz/project_9.jpg",
    gallery: ["/images/brickz/project_9.jpg", "/images/brickz/project_reno_01.jpg", "/images/brickz/project_reno_03.jpg"],
    summary: "Adaptive reuse of a 1920s brick warehouse into a sunlit creative headquarters and boutique architectural showcase.",
    challenge: "Preserving historic exterior brick masonry while inserting a new steel atrium and modern MEP backbone.",
    solution: "Interior steel braced frames were threaded through existing timber bays, preserving 100% of the historic streetscape.",
    features: ["Historic Facade Preservation", "Four-Story Glass Atrium", "High-Efficiency VRF HVAC", "Custom Steel & Oak Staircase"],
  },
  {
    slug: "solid-foundation",
    title: "Solid Foundation",
    category: "Industrial",
    location: "Houston, TX",
    client: "Gulf Industrial Holdings",
    year: "2024",
    area: "480,000 sq ft",
    value: "$62.0M",
    image: "/images/brickz/project_10.jpg",
    gallery: ["/images/brickz/project_10.jpg", "/images/brickz/project_11.jpg", "/images/brickz/project_8.jpg"],
    summary: "Heavy industrial distribution terminal and structural fabrication yard built for continuous 24/7 port logistics.",
    challenge: "Extreme heavy-equipment axle loads and aggressive 14-month turnkey schedule.",
    solution: "Dual-shift concrete paving and pre-engineered heavy crane girders delivered full operational turnover two weeks ahead of schedule.",
    features: ["50-Ton Overhead Bridge Cranes", "Heavy-Duty Reinforced Aprons", "Automated Fire Suppression", "Rail Spur Integration"],
  },
  {
    slug: "integrity-build",
    title: "Integrity Build",
    category: "Commercial",
    location: "Atlanta, GA",
    client: "Pinnacle Financial Tower",
    year: "2025",
    area: "295,000 sq ft",
    value: "$58.4M",
    image: "/images/brickz/project_11.jpg",
    gallery: ["/images/brickz/project_11.jpg", "/images/brickz/project_12.jpg", "/images/brickz/project_7.jpg"],
    summary: "18-story Class-A corporate tower with unitized low-iron glass curtain wall, sky lobby, and smart elevator dispatch.",
    challenge: "Coordinating 38 specialty subcontractors on a tight downtown footprint.",
    solution: "4D BIM scheduling and prefabricated MEP racks streamlined floor-by-floor cycle times to 6 days per story.",
    features: ["Unitized Glass Curtain Wall", "WELL Gold Certified", "Prefabricated MEP Risers", "Executive Sky Conference Center"],
  },
  {
    slug: "horizon-industrial-park",
    title: "Horizon Industrial Park",
    category: "Renovation",
    location: "Dallas, TX",
    client: "Apex Logistics REIT",
    year: "2024",
    area: "240,000 sq ft",
    value: "$29.2M",
    image: "/images/brickz/project_12.jpg",
    gallery: ["/images/brickz/project_12.jpg", "/images/brickz/project_reno_06.jpg", "/images/brickz/project_reno_07.jpg"],
    summary: "Complete structural repositioning and facade modernization of a multi-building industrial commerce campus.",
    challenge: "Upgrading dock capacities, roof structures, and office storefronts while anchor tenants remained operational.",
    solution: "Sequenced quadrant turnovers and night-shift steel reinforcement delivered zero downtime for existing tenants.",
    features: ["Tilt-Wall Facade Refresh", "36 New Hydraulic Dock Levelers", "Cool-Roof TPO Membrane", "Modern Glass Office Entries"],
  },
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Planning & Consultation",
    desc: "Feasibility studies, site analysis, budget modeling, and regulatory roadmapping aligned with your business goals.",
  },
  {
    step: "02",
    title: "Design & Engineering",
    desc: "Architectural blueprints, 3D BIM clash detection, structural calculations, and sustainable material selection.",
  },
  {
    step: "03",
    title: "Construction Execution",
    desc: "Disciplined site mobilization, precision structural builds, daily safety governance, and weekly progress reporting.",
  },
  {
    step: "04",
    title: "Inspection & Handover",
    desc: "Multi-point quality commissioning, occupancy certification, O&M documentation, and post-handover support.",
  },
];

export const STATS = [
  { number: "62.5", suffix: "K", label: "Customer Satisfaction", index: "01" },
  { number: "7.8", suffix: "K", label: "Projects Completed", index: "02" },
  { number: "125", suffix: "+", label: "Construction Award", index: "03" },
  { number: "60.5", suffix: "K", label: "Completed Projects", index: "04" },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Basic Plan",
    tagline: "Ideal for residential renovations, small fit-outs, and structural assessments.",
    monthlyPrice: 299,
    yearlyPrice: 249,
    features: [
      "Project Feasibility & Cost Audit",
      "Site Survey & 2D Floor Planning",
      "Standard Material Specification",
      "Weekly Progress Status Reports",
      "Dedicated Site Coordinator",
      "1-Year Workmanship Warranty",
    ],
  },
  {
    name: "Business Plan",
    tagline: "Complete design-build and general contracting package for commercial developments.",
    monthlyPrice: 599,
    yearlyPrice: 499,
    featured: true,
    features: [
      "Full 3D BIM & Structural Engineering",
      "Permit & Municipal Compliance Handling",
      "Value Engineering & Cost Optimization",
      "Dedicated Project Director & QA Lead",
      "Real-Time Client Portal & Schedule",
      "3-Year Structural & Systems Warranty",
    ],
  },
  {
    name: "Premium Plan",
    tagline: "Enterprise turnkey program management for multi-site & heavy industrial builds.",
    monthlyPrice: 999,
    yearlyPrice: 849,
    features: [
      "Multi-Site Capital Program Governance",
      "LEED & Net-Zero Sustainability Advisory",
      "Priority Self-Perform Structural Crews",
      "24/7 Live Site Telemetry & Drones",
      "Full Commissioning & Digital Twin",
      "5-Year Comprehensive Asset Warranty",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Abdur Rashid",
    role: "VP of Real Estate",
    company: "Metroline Properties",
    topic: "Structural Excellence",
    rating: 5,
    quote:
      "Brickz delivered our 12-story mixed-use tower three weeks ahead of schedule with zero safety incidents. Their weekly BIM transparency gave our investors complete confidence from excavation to handover.",
    avatar: "/images/brickz/client_01.jpg",
  },
  {
    name: "Ronald Richards",
    role: "Operations Director",
    company: "Nordic CleanTech",
    topic: "Industrial Precision",
    rating: 5,
    quote:
      "Achieving super-flat floor tolerances for our robotic warehouse seemed impossible on our timeline. Brickz engineered the slab strategy and surpassed every specification on the first pour.",
    avatar: "/images/brickz/client_02.jpg",
  },
  {
    name: "Leslie Alexander",
    role: "Managing Partner",
    company: "Cascadia Living Group",
    topic: "Sustainable Design-Build",
    rating: 5,
    quote:
      "Their design-build team saved us $1.4M through smart value engineering while elevating the architectural finish quality. They truly operate as a long-term construction partner.",
    avatar: "/images/brickz/client_03.jpg",
  },
  {
    name: "Savannah Nguyen",
    role: "Principal Architect",
    company: "Beacon Architectural Trust",
    topic: "Heritage Renovation",
    rating: 5,
    quote:
      "Preserving a century-old brick facade while inserting a modern glass atrium takes extraordinary craft. Brickz respected every historic detail and kept the jobsite spotless.",
    avatar: "/images/brickz/client_04.jpg",
  },
  {
    name: "Marry Holder",
    role: "Director of Infrastructure",
    company: "Midwest Transit Partners",
    topic: "Civil Works Mastery",
    rating: 5,
    quote:
      "Managing live traffic across an 80,000-vehicle corridor requires elite logistics. Brickz coordinated every night crane lift flawlessly and finished well under our contingency budget.",
    avatar: "/images/brickz/client_05.jpg",
  },
];

export const PARTNER_LOGOS = [
  "/images/brickz/ptnr-b-icons1.png",
  "/images/brickz/ptnr-b-icons2.png",
  "/images/brickz/ptnr-b-icons3.png",
  "/images/brickz/ptnr-b-icons4.png",
  "/images/brickz/ptnr-b-icons5.png",
  "/images/brickz/ptnr-b-icons6.png",
  "/images/brickz/ptnr-b-icons7.png",
  "/images/brickz/ptnr-b-icons8.png",
  "/images/brickz/ptnr-b-icons9.png",
  "/images/brickz/ptnr-b-icons10.png",
  "/images/brickz/ptnr-b-icons11.png",
  "/images/brickz/ptnr-b-icons12.png",
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "jessica-taylor",
    name: "Jessica Taylor",
    role: "Chief Executive Officer",
    image: "/images/brickz/team_01.jpg",
    bio: "Over 22 years leading billion-dollar commercial and civil infrastructure programs across North America.",
    experience: "22+ Years",
    email: "jessica.taylor@brickz.pro",
    phone: "+2 747 642 3301",
  },
  {
    slug: "michael-roberts",
    name: "Michael Roberts",
    role: "VP of Structural Engineering",
    image: "/images/brickz/team_02.jpg",
    bio: "Licensed PE specializing in high-rise concrete cores, seismic retrofits, and long-span steel superstructures.",
    experience: "18+ Years",
    email: "michael.roberts@brickz.pro",
    phone: "+2 747 642 3302",
  },
  {
    slug: "paul-roberts",
    name: "Paul Roberts",
    role: "Director of Project Delivery",
    image: "/images/brickz/team_03.jpg",
    bio: "Leads field operations, BIM scheduling, and OSHA zero-incident safety frameworks across active sites.",
    experience: "16+ Years",
    email: "paul.roberts@brickz.pro",
    phone: "+2 747 642 3303",
  },
  {
    slug: "alexandra-stan",
    name: "Alexandra Stan",
    role: "Lead Architectural Designer",
    image: "/images/brickz/team_04.jpg",
    bio: "LEED AP architect bridging sustainable mass-timber design with high-performance commercial envelopes.",
    experience: "14+ Years",
    email: "alexandra.stan@brickz.pro",
    phone: "+2 747 642 3304",
  },
  {
    slug: "leslie-alexander",
    name: "Leslie Alexander",
    role: "Head of Pre-Construction",
    image: "/images/brickz/team_05.jpg",
    bio: "Specializes in conceptual estimating, value engineering, and global structural material procurement.",
    experience: "15+ Years",
    email: "leslie.alexander@brickz.pro",
    phone: "+2 747 642 3305",
  },
  {
    slug: "carmen-william",
    name: "Carmen William",
    role: "Civil Infrastructure Lead",
    image: "/images/brickz/team_06.jpg",
    bio: "Directs heavy highway, bridge, and municipal stormwater projects with accelerated delivery methods.",
    experience: "17+ Years",
    email: "carmen.william@brickz.pro",
    phone: "+2 747 642 3306",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-sustainable-design-reduces-construction-costs",
    title: "How Sustainable Design Reduces Construction Costs",
    category: "Construction",
    date: "Dec 18, 2025",
    author: "Jessica Taylor",
    readTime: "5 min read",
    image: "/images/brickz/post_06.jpg",
    excerpt:
      "Construction has always been the backbone of human progress, shaping cities and communities while unlocking measurable savings through smart green engineering.",
    quote:
      "Sustainable construction is no longer a premium add-on—when engineered from schematic design, it reduces material waste and slashes 30-year operating costs.",
    content: [
      "Forward-thinking developers increasingly recognize that high-performance building envelopes, passive solar orientation, and modular prefabrication reduce both upfront waste and long-term capital expenditure.",
      "By integrating 3D Building Information Modeling (BIM) during pre-construction, Brickz teams identify structural and MEP clashes digitally before a single cubic yard of concrete is poured—eliminating costly field rework.",
      "Selecting regional recycled-content steel, low-carbon concrete mixes, and right-sized HVAC systems often qualifies projects for accelerated municipal permitting and green-financing incentives that immediately improve project ROI.",
    ],
    tags: ["Sustainability", "Cost Control", "BIM", "Green Building"],
  },
  {
    slug: "green-construction-building-a-sustainable-future",
    title: "Green Construction Building a Sustainable Future",
    category: "Building",
    date: "Dec 12, 2025",
    author: "Alexandra Stan",
    readTime: "6 min read",
    image: "/images/brickz/post_05.jpg",
    excerpt:
      "Digital tools are transforming the way projects are planned and executed, making Net-Zero commercial buildings practical at every scale.",
    quote:
      "Every ton of embodied carbon we engineer out of a concrete or steel frame is a permanent dividend for the communities we build in.",
    content: [
      "Mass timber hybrids, triple-glazed unitized curtain walls, and rainwater harvesting systems are rapidly shifting from showcase pilots to everyday commercial construction standards.",
      "Our sustainability engineers evaluate lifecycle carbon across foundations, facades, and mechanical systems so owners achieve LEED Gold or Platinum certification without schedule delays.",
      "From jobsite electric equipment to 90%+ construction waste diversion, green execution starts the day we mobilize on site.",
    ],
    tags: ["Green Construction", "LEED", "Mass Timber", "Architecture"],
  },
  {
    slug: "commercial-construction-trends-to-watch-this-year",
    title: "Commercial Construction Trends to Watch This Year",
    category: "Commercial",
    date: "Dec 05, 2025",
    author: "Michael Roberts",
    readTime: "4 min read",
    image: "/images/brickz/post_04.jpg",
    excerpt:
      "One of the biggest shifts in commercial construction is the convergence of prefabricated MEP modules, AI scheduling, and adaptive mixed-use spaces.",
    quote:
      "Off-site fabrication turns unpredictable weather risks into factory-controlled precision.",
    content: [
      "Commercial owners demand faster speed-to-market alongside flexible floorplates that can adapt to evolving tenant needs over decades.",
      "Prefabricated bathroom pods, pre-assembled electrical rooms, and unitized facade panels allow parallel workflows off-site while foundations are underway.",
      "Combined with drone progress photogrammetry and cloud-connected QA checklists, modern commercial builds achieve unprecedented predictability.",
    ],
    tags: ["Commercial", "Prefabrication", "Trends", "Technology"],
  },
  {
    slug: "road-highway-construction-challenges-and-solutions",
    title: "Road & Highway Construction Challenges and Solutions",
    category: "Industrial",
    date: "Nov 28, 2025",
    author: "Carmen William",
    readTime: "5 min read",
    image: "/images/brickz/post_03.jpg",
    excerpt:
      "How accelerated bridge construction, smart traffic phasing, and high-durability pavements solve modern highway bottlenecks.",
    quote:
      "Keeping cities moving while rebuilding the arteries beneath them is the defining challenge of civil engineering.",
    content: [
      "Aging highway interchanges require structural rehabilitation without paralyzing regional commerce. Accelerated Bridge Construction (ABC) allows precast superstructures to be rolled into place over a single weekend.",
      "High-performance polymer-modified asphalt and fiber-reinforced bridge decks double service life while reducing maintenance closures.",
      "Real-time geotechnical sensors and GPS-guided grading ensure sub-millimeter drainage accuracy across multi-lane corridors.",
    ],
    tags: ["Civil Works", "Highways", "Infrastructure", "Engineering"],
  },
  {
    slug: "the-importance-of-civil-works-in-modern-infrastructure",
    title: "The Importance of Civil Works in Modern Infrastructure",
    category: "Renovation",
    date: "Nov 19, 2025",
    author: "Paul Roberts",
    readTime: "5 min read",
    image: "/images/brickz/post_01.jpg",
    excerpt:
      "Beneath every skyline lies an engineered network of deep foundations, resilient utilities, and flood-ready civil infrastructure.",
    quote:
      "Great architecture inspires the eye, but great civil engineering guarantees it stands for a century.",
    content: [
      "Before vertical steel rises, civil engineering prepares the ground to endure seismic events, extreme rainfall, and heavy urban loads.",
      "Modern civil works integrate subterranean detention basins, smart utility corridors, and resilient microgrid conduits that future-proof entire districts.",
      "At Brickz, our civil and structural teams collaborate from site acquisition onward to turn challenging parcels into high-value developments.",
    ],
    tags: ["Civil Works", "Foundations", "Urban Planning"],
  },
  {
    slug: "how-quality-construction-impacts-long-term-durability",
    title: "How Quality Construction Impacts Long-Term Durability",
    category: "Residential",
    date: "Nov 10, 2025",
    author: "Leslie Alexander",
    readTime: "6 min read",
    image: "/images/brickz/post_02.jpg",
    excerpt:
      "Why disciplined material testing, waterproofing details, and third-party QA inspections protect asset value for generations.",
    quote:
      "Cutting corners on waterproofing or concrete curing saves pennies today and costs millions five years later.",
    content: [
      "True construction quality lives in the details hidden behind finished walls: vapor barriers, flashing overlaps, concrete slump tests, and torque-verified structural bolts.",
      "Brickz enforces a 120-point digital quality assurance protocol across every structural and envelope milestone, documenting every concealed assembly with high-resolution imagery.",
      "Owners who invest in verifiable construction quality enjoy lower insurance premiums, minimal repair budgets, and stronger resale valuations.",
    ],
    tags: ["Quality Assurance", "Durability", "Residential", "Standards"],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: "air-presser-electric",
    id: "prod-1",
    name: "Air Presser Electric",
    category: "Power Tools",
    price: 245,
    oldPrice: 290,
    rating: 4.9,
    reviews: 34,
    sku: "BRK-AP-401",
    inStock: true,
    image: "/images/brickz/shop1.jpg",
    description: "Heavy-duty jobsite electric air compressor engineered for framing nailers, pneumatic wrenches, and continuous finish work.",
    specs: [
      { label: "Max Pressure", value: "150 PSI" },
      { label: "Tank Capacity", value: "6 Gallons" },
      { label: "Motor", value: "1.8 HP Oil-Free" },
      { label: "Weight", value: "32 lbs" },
    ],
  },
  {
    slug: "brush-cleaner",
    id: "prod-2",
    name: "Brush Cleaner",
    category: "Surface Prep",
    price: 68,
    rating: 4.7,
    reviews: 19,
    sku: "BRK-BC-112",
    inStock: true,
    image: "/images/brickz/shop2.jpg",
    description: "Industrial-grade rotary brush and masonry surface prep system built for rapid mortar cleanup and steel descaling.",
    specs: [
      { label: "Speed", value: "3,200 RPM" },
      { label: "Bristle Type", value: "Hardened Carbon Steel" },
      { label: "Power Source", value: "20V Brushless" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
  {
    slug: "classic-generator",
    id: "prod-3",
    name: "Classic Generator",
    category: "Site Power",
    price: 780,
    oldPrice: 860,
    rating: 4.9,
    reviews: 52,
    sku: "BRK-CG-880",
    inStock: true,
    image: "/images/brickz/shop4.jpg",
    description: "Portable 6500W jobsite generator with reinforced tubular steel roll cage, GFCI outlets, and clean voltage regulation.",
    specs: [
      { label: "Starting Watts", value: "6,500 W" },
      { label: "Running Watts", value: "5,500 W" },
      { label: "Runtime @ 50%", value: "11.5 Hours" },
      { label: "Noise Level", value: "68 dBA" },
    ],
  },
  {
    slug: "drill-driver",
    id: "prod-4",
    name: "Drill Driver",
    category: "Power Tools",
    price: 189,
    oldPrice: 220,
    rating: 5.0,
    reviews: 88,
    sku: "BRK-DD-205",
    inStock: true,
    image: "/images/brickz/shop5.jpg",
    description: "Compact brushless hammer drill driver delivering 1,200 in-lbs of torque with all-metal ratcheting chuck and LED worklight.",
    specs: [
      { label: "Max Torque", value: "1,200 in-lbs" },
      { label: "Chuck Size", value: "1/2 in Metal" },
      { label: "Battery", value: "20V 5.0Ah Lithium" },
      { label: "Speed Settings", value: "2-Speed Variable" },
    ],
  },
  {
    slug: "gas-vacuum",
    id: "prod-5",
    name: "Gas Vacuum",
    category: "Site Equipment",
    price: 340,
    rating: 4.8,
    reviews: 27,
    sku: "BRK-GV-510",
    inStock: true,
    image: "/images/brickz/shop6.jpg",
    description: "HEPA-certified wet/dry jobsite dust extractor engineered for OSHA Table 1 silica compliance during concrete cutting.",
    specs: [
      { label: "Airflow", value: "155 CFM" },
      { label: "Filtration", value: "Dual HEPA 99.97%" },
      { label: "Capacity", value: "12 Gallons" },
      { label: "Hose Length", value: "15 ft Anti-Static" },
    ],
  },
  {
    slug: "glad-light",
    id: "prod-6",
    name: "Glad Light",
    category: "Lighting",
    price: 145,
    oldPrice: 175,
    rating: 4.8,
    reviews: 41,
    sku: "BRK-GL-309",
    inStock: true,
    image: "/images/brickz/shop8.jpg",
    description: "High-output 8,000-lumen tripod LED tower light with IP65 weatherproof housing for overnight pours and interior finishes.",
    specs: [
      { label: "Output", value: "8,000 Lumens" },
      { label: "Color Temp", value: "5000K Daylight" },
      { label: "Ingress Rating", value: "IP65 Weatherproof" },
      { label: "Mast Height", value: "7.5 ft Telescoping" },
    ],
  },
  {
    slug: "hand-balch",
    id: "prod-7",
    name: "Hand Balch",
    category: "Hand Tools",
    price: 95,
    rating: 4.6,
    reviews: 16,
    sku: "BRK-HB-104",
    inStock: true,
    image: "/images/brickz/shop10.jpg",
    description: "Precision forged steel block plane and trim shaping tool with micro-adjustable depth control for architectural carpentry.",
    specs: [
      { label: "Blade Steel", value: "A2 Cryo-Hardened" },
      { label: "Body", value: "Ductile Iron" },
      { label: "Length", value: "6.5 inches" },
      { label: "Finish", value: "Precision Ground" },
    ],
  },
  {
    slug: "hand-hammer",
    id: "prod-8",
    name: "Hand Hammer",
    category: "Hand Tools",
    price: 54,
    rating: 4.9,
    reviews: 63,
    sku: "BRK-HH-018",
    inStock: true,
    image: "/images/brickz/shop12.jpg",
    description: "20oz anti-vibration milled-face framing hammer with magnetic nail starter and forged one-piece steel core.",
    specs: [
      { label: "Head Weight", value: "20 oz" },
      { label: "Face", value: "Milled Framing" },
      { label: "Grip", value: "Shock-Reduction Rubber" },
      { label: "Nail Starter", value: "Magnetic Top Slot" },
    ],
  },
  {
    slug: "hard-renege",
    id: "prod-9",
    name: "Hard Renege",
    category: "Safety Gear",
    price: 112,
    oldPrice: 135,
    rating: 4.8,
    reviews: 29,
    sku: "BRK-HR-702",
    inStock: true,
    image: "/images/brickz/shop_10.jpg",
    description: "ANSI Type II vented carbon-composite safety helmet with 6-point ratchet suspension and integrated magnetic visor mount.",
    specs: [
      { label: "Certification", value: "ANSI Z89.1 Type II" },
      { label: "Shell", value: "Carbon-Reinforced ABS" },
      { label: "Suspension", value: "6-Point Ratchet" },
      { label: "Weight", value: "420 g" },
    ],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    title: "Residential",
    subtitle: "Multi-Family & Luxury Living",
    description: "High-density urban towers, townhome communities, and custom sustainable residences engineered for modern comfort.",
    image: "/images/brickz/industry_01.jpg",
    projectsCount: "140+ Projects",
  },
  {
    title: "Commercial",
    subtitle: "Offices, Retail & Hospitality",
    description: "Class-A corporate headquarters, mixed-use destinations, and flagship retail environments built for brand impact.",
    image: "/images/brickz/industry_02.jpg",
    projectsCount: "210+ Projects",
  },
  {
    title: "Industrial",
    subtitle: "Logistics & Clean Manufacturing",
    description: "Automated fulfillment centers, heavy manufacturing bays, and cold-storage facilities with super-flat slabs.",
    image: "/images/brickz/industry_03.jpg",
    projectsCount: "95+ Projects",
  },
  {
    title: "Civil Works",
    subtitle: "Highways, Bridges & Transit",
    description: "Arterial roadways, composite steel overpasses, stormwater systems, and urban mobility corridors.",
    image: "/images/brickz/industry_04.jpg",
    projectsCount: "80+ Projects",
  },
  {
    title: "Healthcare & Education",
    subtitle: "Institutional Campuses",
    description: "Medical research wings, outpatient centers, and university STEM facilities meeting stringent acoustic and MEP standards.",
    image: "/images/brickz/industry_05.jpg",
    projectsCount: "65+ Projects",
  },
  {
    title: "Public Sector & Energy",
    subtitle: "Resilient Infrastructure",
    description: "Municipal civic buildings, solar microgrid installations, and hardened utility substations built to last.",
    image: "/images/brickz/industry_06.jpg",
    projectsCount: "50+ Projects",
  },
];

export const FAQS = [
  {
    category: "General",
    q: "What types of construction projects does Brickz specialize in?",
    a: "Brickz delivers full-scope commercial buildings, multi-family residential towers, industrial & logistics facilities, heavy civil infrastructure, and complex structural renovations.",
  },
  {
    category: "General",
    q: "How do I request a project estimate or site consultation?",
    a: "You can submit your project scope through our Appointment or Contact Us page. A pre-construction director will respond within 24 business hours to schedule a discovery call and site walk.",
  },
  {
    category: "Process",
    q: "Do you offer Design-Build as well as traditional General Contracting?",
    a: "Yes. We execute both Design-Build (single contract covering architecture, engineering, and construction) and traditional CM-at-Risk / lump-sum General Contracting alongside your existing architect.",
  },
  {
    category: "Process",
    q: "How do you keep construction budgets and schedules transparent?",
    a: "Every client receives access to weekly BIM look-ahead schedules, open-book subcontractor bids, earned-value cost dashboards, and drone progress photography.",
  },
  {
    category: "Safety & Quality",
    q: "What safety certifications and insurance coverage do you carry?",
    a: "All Brickz field supervisors hold OSHA-30 certification, and we maintain an EMR well below industry average along with comprehensive general liability, builder's risk, and bonding capacity.",
  },
  {
    category: "Safety & Quality",
    q: "Can Brickz handle LEED, WELL, or Net-Zero sustainability goals?",
    a: "Absolutely. Our in-house LEED AP specialists integrate low-carbon concrete, mass timber, high-efficiency MEP, and waste diversion tracking from schematic design through commissioning.",
  },
];

export const OFFICES = [
  {
    city: "New York Office",
    address: "450 Lexington Ave, Suite 1200, New York, NY 10017",
    phone: "+1 (212) 747-6420",
    email: "ny@brickz.pro",
    image: "/images/brickz/contact-img1-001.jpg",
  },
  {
    city: "Canada Office",
    address: "181 Bay Street, Suite 2400, Toronto, ON M5J 2T3",
    phone: "+1 (416) 555-0194",
    email: "toronto@brickz.pro",
    image: "/images/brickz/contact-img1-02.jpg",
  },
  {
    city: "Mexico Office",
    address: "Paseo de la Reforma 296, Juárez, 06600 CDMX",
    phone: "+52 55 4162 8890",
    email: "cdmx@brickz.pro",
    image: "/images/brickz/contact-img1-03.jpg",
  },
  {
    city: "Washington Office",
    address: "1100 Pennsylvania Ave NW, Washington, DC 20004",
    phone: "+1 (202) 555-0148",
    email: "dc@brickz.pro",
    image: "/images/brickz/contact-img1-04.jpg",
  },
];
