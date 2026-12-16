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
];
