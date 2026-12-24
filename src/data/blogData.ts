export type BlogCategory =
  | 'All'
  | 'Geospatial & LiDAR'
  | 'Drone & Survey'
  | 'LinkedIn Updates';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: Exclude<BlogCategory, 'All'>;
  date: string;
  readTime: string;
  author: string;
  imageSrc: string;
  linkedinUrl: string;
  featured?: boolean;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'vegetation-encroachment-analysis-using-lidar',
    title: 'Vegetation Encroachment Analysis Using LiDAR',
    excerpt:
      'Smarter insight into powerline corridor vegetation and clearance — turning LiDAR data into actionable infrastructure insights.',
    content: [
      'Maintaining safe clearance between high-voltage transmission conductors and surrounding vegetation is critical to preventing outages and wildfire hazards.',
      'Using high-density 3D LiDAR point clouds, Tecnoglance identifies encroachment zones, classifies canopy height relative to conductor sag, and delivers prioritized clearance reports for utility maintenance teams.',
    ],
    category: 'Geospatial & LiDAR',
    date: 'Dec 2026',
    readTime: '3 min read',
    author: 'Tecnoglance Consulting Pvt. Ltd.',
    imageSrc: '/assets/Post/LiDAR Vegetation Encroachment Analysis.png',
    linkedinUrl: 'https://www.linkedin.com/company/tecnoglance-consulting-pvt-ltd/',
    featured: true,
  },
  {
    id: '2',
    slug: 'how-lidar-technology-works',
    title: 'How LiDAR Technology Works',
    excerpt:
      'LiDAR captures millions of 3D points on the ground, vegetation, and transmission infrastructure with high accuracy and penetration.',
    content: [
      '1. Data Acquisition: LiDAR sensors emit laser pulses from the air and capture millions of reflected points.',
      '2. 3D Point Cloud Generation: Reflected points are processed to create a dense 3D point cloud of the corridor.',
      '3. Processing & Classification: Advanced algorithms classify points into ground, high and low vegetation, conductors, towers, and other objects.',
      '4. Analysis & Insights: Clearance measurements and encroachment zones are identified to support safer powerline corridors and better decision-making.',
    ],
    category: 'Geospatial & LiDAR',
    date: 'Nov 2026',
    readTime: '4 min read',
    author: 'Tecnoglance LiDAR Team',
    imageSrc: '/assets/Post/How LiDAR Technology Works.png',
    linkedinUrl: 'https://www.linkedin.com/company/tecnoglance-consulting-pvt-ltd/',
  },
  {
    id: '3',
    slug: 'solar-panel-inspection-using-drone-technology',
    title: 'Solar Panel Inspection Using Drone Technology',
    excerpt:
      'Precision solar site surveys, rapid terrain mapping, thermal & near-infrared imaging, and construction progress monitoring.',
    content: [
      'Utility-scale solar installations require fast, accurate inspection across vast acreage without disrupting operations.',
      'Tecnoglance combines high-resolution aerial imaging, thermal and near-infrared sensors, and geospatial data processing to support precision solar site surveys, terrain mapping, and construction progress monitoring.',
    ],
    category: 'Drone & Survey',
    date: 'Nov 2026',
    readTime: '3 min read',
    author: 'Tecnoglance Drone Practice',
    imageSrc: '/assets/Post/Frame 101.png',
    linkedinUrl: 'https://www.linkedin.com/company/tecnoglance-consulting-pvt-ltd/',
  },
  {
    id: '4',
    slug: 'drone-and-dgps-surveying',
    title: 'Drone & DGPS Surveying: Precision in Every Point',
    excerpt:
      'Combining aerial drone surveying with high-precision DGPS ground positioning to deliver detailed maps, models, and actionable insights.',
    content: [
      'Drone Surveying: Precision in every point and intelligence in every survey across complex terrain.',
      'DGPS Surveying: Accurate ground control positioning with high horizontal and vertical precision.',
      'Accurate Outputs: Detailed orthomosaics, elevation models, and engineering-ready spatial deliverables.',
    ],
    category: 'Drone & Survey',
    date: 'Oct 2026',
    readTime: '3 min read',
    author: 'Tecnoglance Survey Team',
    imageSrc: '/assets/Post/Frame 75.png',
    linkedinUrl: 'https://www.linkedin.com/company/tecnoglance-consulting-pvt-ltd/',
  },
  {
    id: '5',
    slug: 'powerline-classification-using-lidar',
    title: 'Powerline Classification Using LiDAR',
    excerpt:
      'Turning point cloud data into valuable infrastructure insights for electrical transmission networks.',
    content: [
      'Classifying towers, poles, insulators, and catenary conductors from raw LiDAR scans gives engineering and maintenance teams an exact 3D digital twin of their grid.',
      'Follow Tecnoglance on LinkedIn for more infrastructure case studies and spatial engineering updates.',
    ],
    category: 'LinkedIn Updates',
    date: 'Oct 2026',
    readTime: '2 min read',
    author: 'Tecnoglance Consulting Pvt. Ltd.',
    imageSrc: '/assets/Post/Instagram post - 1.png',
    linkedinUrl: 'https://www.linkedin.com/company/tecnoglance-consulting-pvt-ltd/',
  },
  {
    id: '6',
    slug: 'building-interpretation-in-arcmap',
    title: 'Building interpretation in ArcMap',
    excerpt:
      'Mapped building footprints, heights, roof types, and structural attributes across Romania using precision ArcMap digitization workflows.',
    content: [
      'Accurate urban building databases are the backbone of municipal planning, disaster risk assessment, utility routing, and telecommunications modeling. For our engagement in Romania, Tecnoglance analysts produced high-precision 2D building footprints enriched with multi-attribute metadata directly inside ArcMap.',
      'Working from high-resolution aerial orthophotos, our team delineated complex residential blocks, courtyards, and commercial structures with strict topological snapping rules — ensuring zero overlaps, clean right-angle corners, and seamless adjacency across dense European street grids.',
      'Beyond 2D geometry, each polygon was attributed with building height estimates, roof typology, structural material class, and land-use designation. Multi-stage peer QA checks validated every tile against client tolerance thresholds before delivery in production-ready geodatabases.',
      'The resulting spatial dataset enabled regional planners to accelerate infrastructure siting, solar potential analysis, and property-level GIS reporting with confidence.',
    ],
    category: 'Geospatial & LiDAR',
    date: 'Sep 2026',
    readTime: '4 min read',
    author: 'Tecnoglance GIS Team · Romania',
    imageSrc: '/assets/generated/project-romania.jpg',
    linkedinUrl: 'https://www.linkedin.com/company/tecnoglance-consulting-pvt-ltd/',
  },
  {
    id: '7',
    slug: 'satellite-footprint-mapping',
    title: 'Satellite footprint mapping',
    excerpt:
      'Extracted orthogonal building footprints from high-resolution satellite imagery across New South Wales, Australia.',
    content: [
      'Mapping rapidly developing coastal and suburban regions requires scalable workflows capable of extracting thousands of structures consistently. For New South Wales, Australia, Tecnoglance executed a satellite-derived building footprint mapping program covering dense residential corridors and beachfront communities.',
      'Combining sub-meter satellite imagery with structured ArcGIS digitization and automated QA scripts, our analysts captured clean orthogonal footprints adjusted for off-nadir lean and tree-canopy occlusion.',
      'Each delivery batch passed automated geometry validation — checking minimum area rules, self-intersections, sliver polygons, and edge alignment against parcel boundaries — followed by manual review by senior GIS specialists.',
      'The completed layers supported urban growth tracking, flood-zone exposure modeling, and emergency response planning across local government jurisdictions.',
    ],
    category: 'Geospatial & LiDAR',
    date: 'Aug 2026',
    readTime: '4 min read',
    author: 'Tecnoglance Mapping Team · Australia',
    imageSrc: '/assets/generated/project-australia.jpg',
    linkedinUrl: 'https://www.linkedin.com/company/tecnoglance-consulting-pvt-ltd/',
  },
  {
    id: '8',
    slug: 'power-line-classification',
    title: 'Power line classification',
    excerpt:
      'Captured 3D conductor, tower, and vegetation clearance data from high-density LiDAR scans to support utility maintenance and planning across India.',
    content: [
      'Overhead transmission corridors across India traverse rugged hills, dense forests, and growing peri-urban settlements. Reliable grid operations depend on knowing exactly where conductors hang relative to terrain, towers, and encroaching vegetation.',
      'Using airborne LiDAR point clouds, Tecnoglance specialists performed detailed 3D classification separating ground, low/medium/high vegetation, transmission towers, insulators, shield wires, and energized catenary conductors.',
      'From the classified point cloud, our engineers generated clearance danger matrices, conductor sag profiles, and vectorized corridor centerlines to highlight thermal and wind-sway risk zones before they escalate into outages.',
      'Delivering clean, LAS-standard classified tiles gave utility maintenance teams actionable visibility to prioritize trimming crews, plan upgrades, and strengthen grid resilience.',
    ],
    category: 'Geospatial & LiDAR',
    date: 'Jul 2026',
    readTime: '5 min read',
    author: 'Tecnoglance LiDAR Team · India',
    imageSrc: '/assets/generated/industry-infra.jpg',
    linkedinUrl: 'https://www.linkedin.com/company/tecnoglance-consulting-pvt-ltd/',
  },
];
