export interface ServiceCapability {
  index: string;
  title: string;
  description: string;
}

export interface ServiceApplication {
  title: string;
  description: string;
}

export interface RelatedServiceRef {
  slug: string;
  title: string;
}

export interface ServiceDetail {
  slug: string;
  breadcrumb: string;
  title: string;
  subtitle: string;
  caption: string;
  discipline: string;
  capabilitiesEyebrow?: string;
  capabilitiesHeading: string;
  capabilitiesSubheading: string;
  capabilities: ServiceCapability[];
  applications: ServiceApplication[];
  related: RelatedServiceRef[];
  ctaPrompt: string;
  motif:
    | 'vision'
    | 'lidar'
    | 'ai'
    | 'telecom'
    | 'mapping'
    | 'land'
    | 'gis'
    | 'cad'
    | 'software'
    | 'survey'
    | 'bim';
  imageSrc: string;
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: 'data-annotation',
    breadcrumb: 'HOME / SERVICES / DATA ANNOTATION',
    title: 'Data Annotation',
    subtitle:
      'Label and structure images, video, point clouds, and language data for AI and machine learning.',
    caption: 'COMPUTER VISION / ANNOTATION',
    discipline: 'Data & AI',
    capabilitiesHeading: 'Annotation for each data type',
    capabilitiesSubheading:
      'From sensor sequences to multilingual text, Tecnoglance labels and enriches datasets for training and validation.',
    capabilities: [
      {
        index: '01',
        title: '3D point cloud annotation',
        description:
          'Classify vehicles, pedestrians, roads, and other objects using cuboids and semantic segmentation.',
      },
      {
        index: '02',
        title: 'LiDAR sequence annotation',
        description:
          'Track moving and static objects across frames for ADAS and autonomous perception.',
      },
      {
        index: '03',
        title: 'Image and video annotation',
        description:
          'Apply 2D bounding boxes and frame-level labels for object detection and recognition.',
      },
      {
        index: '04',
        title: 'Keypoint annotation',
        description:
          'Mark landmarks on people, objects, or assets to support pose estimation and tracking.',
      },
      {
        index: '05',
        title: 'Line, polygon, and geo annotation',
        description:
          'Trace shapes, boundaries, and location features for computer vision and spatial datasets.',
      },
      {
        index: '06',
        title: 'Text and language annotation',
        description:
          'Label text and multilingual datasets for natural language processing.',
      },
    ],
    applications: [
      { title: 'Autonomous driving', description: 'ADAS and perception datasets.' },
      { title: 'Computer vision', description: 'Detection, tracking, and segmentation.' },
      { title: 'Language models', description: 'Text and multilingual training data.' },
    ],
    related: [
      { slug: 'lidar-services', title: 'LiDAR Services' },
      { slug: 'ai-product-development', title: 'AI Product Development' },
      { slug: 'mapping-and-navigation', title: 'Mapping and Navigation' },
    ],
    ctaPrompt: 'Tell us what you need from data annotation.',
    motif: 'vision',
    imageSrc: '/assets/generated/industry-mobility.jpg',
  },
  {
    slug: 'lidar-services',
    breadcrumb: 'HOME / SERVICES / LIDAR SERVICES',
    title: 'LiDAR Services',
    subtitle:
      'Convert raw point clouds into classified data, elevation models, and reliable maps for infrastructure and environmental projects.',
    caption: 'LiDAR / POINT CLOUDS',
    discipline: 'Geospatial & engineering',
    capabilitiesHeading: 'From point clouds to spatial models',
    capabilitiesSubheading:
      'Process, classify, and extract useful features from 3D data for mapping and analysis.',
    capabilities: [
      {
        index: '01',
        title: 'LiDAR data processing',
        description:
          'Structure point clouds and detect, track, or classify objects across sequential frames.',
      },
      {
        index: '02',
        title: 'Contour generation',
        description:
          'Extract elevation profiles and terrain contours for planning and engineering.',
      },
      {
        index: '03',
        title: 'Terrain and surface modeling',
        description:
          'Create digital terrain models (DTM) and digital surface models (DSM).',
      },
      {
        index: '04',
        title: 'Advanced classification',
        description:
          'Separate ground, buildings, vegetation, and infrastructure into useful classes.',
      },
      {
        index: '05',
        title: 'Power line classification',
        description:
          'Map transmission lines, poles, and surrounding vegetation in utility corridors.',
      },
      {
        index: '06',
        title: 'Hydro projects',
        description:
          'Map rivers, reservoirs, and catchments for flood risk and water resource planning.',
      },
    ],
    applications: [
      { title: 'Infrastructure', description: 'Terrain and utility corridor mapping.' },
      { title: 'Environment', description: 'Flood risk and resource management.' },
      { title: 'Mobility', description: 'Spatial inputs for autonomous navigation.' },
    ],
    related: [
      { slug: 'data-annotation', title: 'Data Annotation' },
      { slug: 'mapping-and-navigation', title: 'Mapping and Navigation' },
      { slug: 'gis-software-and-automation', title: 'GIS Software and Automation' },
    ],
    ctaPrompt: 'Tell us what you need from LiDAR services.',
    motif: 'lidar',
    imageSrc: '/assets/generated/industry-infra.jpg',
  },
  {
    slug: 'ai-product-development',
    breadcrumb: 'HOME / SERVICES / AI PRODUCT DEVELOPMENT',
    title: 'AI Product Development',
    subtitle:
      'Build custom AI products that combine machine learning, data science, and automation, from concept to deployment.',
    caption: 'AI / PRODUCT DEVELOPMENT',
    discipline: 'Data & AI',
    capabilitiesHeading: 'Four AI product areas',
    capabilitiesSubheading:
      'Tecnoglance combines predictive analytics, NLP, and computer vision in products tailored to specific workflows.',
    capabilities: [
      {
        index: '01',
        title: 'AI for agriculture',
        description:
          'Monitor crop health, forecast yields, and detect threats using satellite and sensor data.',
      },
      {
        index: '02',
        title: 'Forest monitoring',
        description:
          'Classify vegetation, monitor deforestation, and assess fire risk from imagery.',
      },
      {
        index: '03',
        title: 'AI-powered HRMS',
        description:
          'Support recruitment, workforce planning, and performance workflows with analytics and automation.',
      },
      {
        index: '04',
        title: 'Geospatial AI',
        description:
          'Combine satellite imagery and GIS to classify land use and monitor environmental change.',
      },
    ],
    applications: [
      { title: 'Predictive analytics', description: 'Forecast outcomes and resource needs.' },
      { title: 'Computer vision', description: 'Analyze visual signals and change.' },
      { title: 'Intelligent automation', description: 'Integrate AI into existing workflows.' },
    ],
    related: [
      { slug: 'data-annotation', title: 'Data Annotation' },
      { slug: 'gis-software-and-automation', title: 'GIS Software and Automation' },
      { slug: 'software-development', title: 'Software Development' },
    ],
    ctaPrompt: 'Tell us what you need from AI product development.',
    motif: 'ai',
    imageSrc: '/assets/Service/ai product development.png',
  },
  {
    slug: 'telecommunications',
    breadcrumb: 'HOME / SERVICES / TELECOMMUNICATIONS',
    title: 'Telecommunications',
    subtitle:
      'Plan, design, and document fiber, broadband, and wireless networks with geospatial data.',
    caption: 'NETWORKS / CONNECTED INFRASTRUCTURE',
    discipline: 'Geospatial & engineering',
    capabilitiesHeading: 'Design and document network assets',
    capabilitiesSubheading:
      'Support communications providers with planning, mapping, and engineering documentation for wired and wireless networks.',
    capabilities: [
      {
        index: '01',
        title: 'Fiber and broadband design',
        description:
          'Produce FTTx routing, high- and low-level designs, asset inventories, and as-built updates.',
      },
      {
        index: '02',
        title: 'Permitting and right-of-way',
        description:
          'Prepare permit drawings, layouts, land-base information, and supporting documentation.',
      },
      {
        index: '03',
        title: 'Construction packages',
        description:
          'Compile quantities, construction sheets, splice diagrams, and cross-section details.',
      },
      {
        index: '04',
        title: 'Pole loading and make-ready',
        description:
          'Review loads, clearances, at-risk assets, and replacement or make-ready designs.',
      },
      {
        index: '05',
        title: 'Wireless networks',
        description:
          'Develop site and construction drawings for small cells, wireless sites, and DAS.',
      },
      {
        index: '06',
        title: 'Geodata and land base',
        description:
          'Prepare GIS layers for RF planning, propagation models, and network decisions.',
      },
    ],
    applications: [
      { title: 'Fiber rollouts', description: 'Planning, routing, permits, and design.' },
      { title: 'Wireless upgrades', description: 'Site documentation and radio planning.' },
      { title: 'Network inventories', description: 'Geospatial assets and as-built records.' },
    ],
    related: [
      { slug: 'mapping-and-navigation', title: 'Mapping and Navigation' },
      { slug: 'gis-software-and-automation', title: 'GIS Software and Automation' },
      { slug: 'cad-design-and-drafting', title: 'CAD Design and Drafting' },
    ],
    ctaPrompt: 'Tell us what you need from telecommunications.',
    motif: 'telecom',
    imageSrc: '/assets/generated/service-telecom.jpg',
  },
  {
    slug: 'mapping-and-navigation',
    breadcrumb: 'HOME / SERVICES / MAPPING AND NAVIGATION',
    title: 'Mapping and Navigation',
    subtitle:
      'Create the maps, road networks, and location datasets that planning teams and navigation systems depend on.',
    caption: 'MAPPING / SPATIAL DATA',
    discipline: 'Geospatial & engineering',
    capabilitiesHeading: 'Maps, survey data, and 3D models',
    capabilitiesSubheading:
      'Create spatial data for urban planning, land surveying, real estate, environmental management, and government.',
    capabilities: [
      {
        index: '01',
        title: '2D and 3D mapping',
        description:
          'Build geographic representations for planning, construction, and environmental analysis.',
      },
      {
        index: '02',
        title: 'Parcel and cadastral mapping',
        description:
          'Capture land boundaries, survey points, and property attributes.',
      },
      {
        index: '03',
        title: '360° imagery base maps',
        description:
          'Use panoramic imagery to map context and update land and infrastructure attributes.',
      },
      {
        index: '04',
        title: 'Building footprints',
        description:
          'Delineate building outlines for site analysis and development planning.',
      },
      {
        index: '05',
        title: 'Road networks and POIs',
        description:
          'Collect and verify street links, attributes, points of interest, and addresses.',
      },
      {
        index: '06',
        title: '3D landmarks and city models',
        description:
          'Build georeferenced models and apply textures from photographs and related data.',
      },
    ],
    applications: [
      { title: 'Planning and development', description: 'Urban planning and construction data.' },
      { title: 'Navigation', description: 'Road networks, addresses, and POIs.' },
      { title: 'Public administration', description: 'Land boundaries and municipal mapping.' },
    ],
    related: [
      { slug: 'land-information', title: 'Land Information' },
      { slug: 'lidar-services', title: 'LiDAR Services' },
      { slug: 'gis-software-and-automation', title: 'GIS Software and Automation' },
    ],
    ctaPrompt: 'Tell us what you need from mapping and navigation.',
    motif: 'mapping',
    imageSrc: '/assets/generated/mapping-odisha.jpg',
  },
  {
    slug: 'land-information',
    breadcrumb: 'HOME / SERVICES / LAND INFORMATION',
    title: 'Land Information',
    subtitle:
      'Organize parcel boundaries, survey points, and property attributes so land records are easier to map and use.',
    caption: 'LAND INFORMATION / GIS IMAGERY',
    discipline: 'Geospatial & engineering',
    capabilitiesHeading: 'Land records in a spatial format',
    capabilitiesSubheading:
      'Bring parcel geometry and property attributes together for land administration and planning.',
    capabilities: [
      {
        index: '01',
        title: 'Digital parcel mapping',
        description:
          'Represent parcel boundaries and survey points in a GIS-ready map.',
      },
      {
        index: '02',
        title: 'Cadastral mapping',
        description:
          'Map property boundaries and relate them to ownership records and land use.',
      },
      {
        index: '03',
        title: 'Property attributes',
        description:
          'Connect parcels with relevant survey and administrative information for review.',
      },
    ],
    applications: [
      { title: 'Land administration', description: 'Parcel maps and linked records.' },
      { title: 'Property management', description: 'Clearer boundaries and attributes.' },
      { title: 'Public planning', description: 'Land information for decisions.' },
    ],
    related: [
      { slug: 'mapping-and-navigation', title: 'Mapping and Navigation' },
      { slug: 'gis-software-and-automation', title: 'GIS Software and Automation' },
      { slug: 'cad-design-and-drafting', title: 'CAD Design and Drafting' },
    ],
    ctaPrompt: 'Tell us what you need from land information.',
    motif: 'land',
    imageSrc: '/assets/generated/industry-urban.jpg',
  },
  {
    slug: 'gis-software-and-automation',
    breadcrumb: 'HOME / SERVICES / GIS SOFTWARE AND AUTOMATION',
    title: 'GIS Software and Automation',
    subtitle:
      'Build GIS applications and automate recurring tasks, from combining data sources to managing and analyzing spatial information.',
    caption: 'GIS / EARTH OBSERVATION',
    discipline: 'Geospatial & engineering',
    capabilitiesHeading: 'GIS systems built for your workflows',
    capabilitiesSubheading:
      'Bring data from multiple sources into a usable format, visualize geography, and automate recurring work.',
    capabilities: [
      {
        index: '01',
        title: 'GIS application development',
        description:
          'Develop tailored GIS applications and interfaces for spatial workflows.',
      },
      {
        index: '02',
        title: 'Geospatial databases',
        description:
          'Design databases and integrate spatial data from multiple sources.',
      },
      {
        index: '03',
        title: 'Application and data migration',
        description:
          'Move applications and databases into a new environment or common format.',
      },
      {
        index: '04',
        title: 'Spatial data infrastructure',
        description:
          'Organize how geographic data is exchanged, maintained, and accessed.',
      },
      {
        index: '05',
        title: 'Open-source GIS environments',
        description:
          'Develop solutions using open-source geospatial tools where appropriate.',
      },
      {
        index: '06',
        title: 'Workflow and quality automation',
        description:
          'Automate recurring design, data, and quality tasks across GIS, CAD, and telecom.',
      },
    ],
    applications: [
      { title: 'Government and industry', description: 'Spatial data management and analysis.' },
      { title: 'Design operations', description: 'Repeatable CAD and GIS workflows.' },
      { title: 'Network modernization', description: 'Telecom data and quality processes.' },
    ],
    related: [
      { slug: 'mapping-and-navigation', title: 'Mapping and Navigation' },
      { slug: 'telecommunications', title: 'Telecommunications' },
      { slug: 'cad-design-and-drafting', title: 'CAD Design and Drafting' },
    ],
    ctaPrompt: 'Tell us what you need from GIS software and automation.',
    motif: 'gis',
    imageSrc: '/assets/Service/gis-software-and-automation.jpg',
  },
  {
    slug: 'cad-design-and-drafting',
    breadcrumb: 'HOME / SERVICES / CAD DESIGN AND DRAFTING',
    title: 'CAD Design and Drafting',
    subtitle:
      'Create technical drawings and 2D or 3D design documentation for architects, engineers, and construction teams.',
    caption: 'CAD / DRAFTING GRID',
    discipline: 'Geospatial & engineering',
    capabilitiesHeading: 'Technical drawings and design documentation',
    capabilitiesSubheading:
      'Tecnoglance supports architects, engineers, and construction firms with AutoCAD drafting, design, and rendering.',
    capabilities: [
      {
        index: '01',
        title: 'AutoCAD drafting',
        description:
          'Prepare CAD drawings for architecture, engineering, and construction teams.',
      },
      {
        index: '02',
        title: '2D and 3D design drafting',
        description:
          'Develop plans, views, and design documentation in 2D or 3D.',
      },
      {
        index: '03',
        title: 'AutoCAD rendering',
        description:
          'Create rendered views to communicate design intent and support review.',
      },
    ],
    applications: [
      { title: 'Architecture', description: 'Technical drawings and design views.' },
      { title: 'Engineering', description: 'Design and drafting documentation.' },
      { title: 'Construction', description: 'Drawings to communicate project details.' },
    ],
    related: [
      { slug: 'gis-software-and-automation', title: 'GIS Software and Automation' },
      { slug: 'mapping-and-navigation', title: 'Mapping and Navigation' },
      { slug: 'telecommunications', title: 'Telecommunications' },
    ],
    ctaPrompt: 'Tell us what you need from CAD design and drafting.',
    motif: 'cad',
    imageSrc: '/assets/Service/cad-design-and-drafting.jpg',
  },
  {
    slug: 'software-development',
    breadcrumb: 'HOME / SERVICES / SOFTWARE DEVELOPMENT',
    title: 'Software Development',
    subtitle:
      'Explore Tecnoglance software for eCommerce, billing, customer relationships, pharmacies, and hospitals.',
    caption: 'SOFTWARE / BUSINESS APPLICATIONS',
    discipline: 'Business software',
    capabilitiesEyebrow: '01 / SOFTWARE PRODUCTS',
    capabilitiesHeading: 'Software for daily operations',
    capabilitiesSubheading:
      'Explore dedicated Tecnoglance products for selling online, managing customers, billing, and running healthcare operations.',
    capabilities: [
      {
        index: '01',
        title: 'eCommerce Software',
        description:
          'Manage product catalogs, shopping carts, inventory, and online checkout.',
      },
      {
        index: '02',
        title: 'Billing Software',
        description:
          'Manage invoices, payments, inventory, and GST billing and returns.',
      },
      {
        index: '03',
        title: 'CRM Software',
        description:
          'Bring customer interactions and multichannel service requests into one workspace.',
      },
      {
        index: '04',
        title: 'Pharmacy Management Software',
        description:
          'Track pharmacy billing, customer records, finances, and operational activity.',
      },
      {
        index: '05',
        title: 'Hospital Management Software',
        description:
          'Coordinate inpatient and outpatient workflows, scheduling, pharmacy, and diagnostic reporting.',
      },
    ],
    applications: [
      { title: 'Commerce and finance', description: 'Storefronts, billing, and payments.' },
      { title: 'Customer operations', description: 'Support and CRM workflows.' },
      { title: 'Healthcare operations', description: 'Pharmacy and hospital administration.' },
    ],
    related: [
      { slug: 'ai-product-development', title: 'AI Product Development' },
      { slug: 'gis-software-and-automation', title: 'GIS Software and Automation' },
      { slug: 'data-annotation', title: 'Data Annotation' },
    ],
    ctaPrompt: 'Tell us what you need from software development.',
    motif: 'software',
    imageSrc: '/assets/Service/software-development.jpg',
  },
  {
    slug: 'survey',
    breadcrumb: 'HOME / SERVICES / SURVEY',
    title: 'Survey Services',
    subtitle:
      'Capture accurate ground and aerial measurements with LiDAR Survey, DGPS Survey, and Drone Survey for engineering and mapping.',
    caption: 'FIELD SURVEY / LIDAR, DGPS & DRONE',
    discipline: 'Geospatial & engineering',
    capabilitiesHeading: 'Three integrated survey disciplines',
    capabilitiesSubheading:
      'Combine aerial LiDAR, high-precision DGPS ground control, and drone photogrammetry for survey-grade spatial deliverables.',
    capabilities: [
      {
        index: '01',
        title: 'LiDAR Survey',
        description:
          'High-density aerial and terrestrial laser scanning to capture terrain elevation, vegetation canopy, and corridor geometry.',
      },
      {
        index: '02',
        title: 'DGPS Survey',
        description:
          'Differential GPS ground control and topographic surveying for millimeter-to-centimeter horizontal and vertical accuracy.',
      },
      {
        index: '03',
        title: 'Drone Survey',
        description:
          'UAV photogrammetry, orthomosaic generation, volumetric calculations, and rapid site progress monitoring.',
      },
    ],
    applications: [
      {
        title: 'Infrastructure & Corridors',
        description: 'Topographic baselines for highways, railways, and utility routes.',
      },
      {
        title: 'Land & Cadastral',
        description: 'Georeferenced boundary verification and ground control networks.',
      },
      {
        title: 'Solar & Construction',
        description: 'Site grading, volumetric tracking, and progress surveys.',
      },
    ],
    related: [
      { slug: 'lidar-services', title: 'LiDAR Services' },
      { slug: 'mapping-and-navigation', title: 'Mapping and Navigation' },
      { slug: 'land-information', title: 'Land Information' },
    ],
    ctaPrompt: 'Tell us what you need from field survey services.',
    motif: 'survey',
    imageSrc: '/assets/Service/survey-services.jpg',
  },
  {
    slug: 'bim',
    breadcrumb: 'HOME / SERVICES / BIM',
    title: 'BIM Services',
    subtitle:
      'Build intelligent 3D Building Information Models for architecture, structure, MEP coordination, and construction lifecycle management.',
    caption: 'BIM / BUILDING INFORMATION MODELING',
    discipline: 'Geospatial & engineering',
    capabilitiesHeading: 'Digital twins for the built environment',
    capabilitiesSubheading:
      'From Scan-to-BIM point cloud conversion to multi-discipline clash detection and as-built documentation.',
    capabilities: [
      {
        index: '01',
        title: 'Architectural & Structural BIM',
        description:
          'Create detailed LOD 100–500 Revit models for buildings, facades, structural frames, and site layouts.',
      },
      {
        index: '02',
        title: 'MEP Modeling & Coordination',
        description:
          'Model mechanical, electrical, and plumbing systems with automated clash detection prior to construction.',
      },
      {
        index: '03',
        title: 'Scan-to-BIM & As-Built',
        description:
          'Convert LiDAR laser scans and point clouds into accurate as-built BIM models for renovation and asset management.',
      },
    ],
    applications: [
      {
        title: 'Architecture & Design',
        description: 'Coordinated 3D models and construction documentation.',
      },
      {
        title: 'Construction Delivery',
        description: 'Clash resolution, quantity takeoffs, and phased scheduling.',
      },
      {
        title: 'Facility Management',
        description: 'As-built digital twins for long-term operations.',
      },
    ],
    related: [
      { slug: 'cad-design-and-drafting', title: 'CAD Design and Drafting' },
      { slug: 'lidar-services', title: 'LiDAR Services' },
      { slug: 'survey', title: 'Survey Services' },
    ],
    ctaPrompt: 'Tell us what you need from BIM services.',
    motif: 'bim',
    imageSrc: '/assets/Service/bim-services.jpg',
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}
