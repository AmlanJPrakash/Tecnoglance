export interface ProductDetail {
  slug: string;
  brand: string;
  name: string;
  category: string;
  tagline: string;
  headline: string;
  summary: string;
  panelBg: string;
  imageSrc: string;
  stats: { value: string; label: string }[];
  overview: string[];
  features: { title: string; description: string }[];
  highlights: string[];
}

export const SHOWCASE_PRODUCTS: ProductDetail[] = [
  {
    slug: 'agrosense',
    brand: 'AGROSENSE',
    name: 'AgroSense Spatial AI',
    category: 'Geospatial AI',
    tagline: 'Satellite & drone crop intelligence',
    headline: 'Satellite & drone crop intelligence built for modern agriculture',
    summary:
      'Automated vegetation indexing, yield estimation, and land-use classification powered by multispectral imagery and custom spatial AI pipelines.',
    panelBg: '#B84D28',
    imageSrc: '/assets/Product/p1.png',
    stats: [
      { value: '10x', label: 'Faster NDVI vegetation indexing' },
      { value: '96%', label: 'Land-use classification accuracy' },
      { value: '24h', label: 'Typical orthomosaic turnaround' },
    ],
    overview: [
      'AgroSense brings satellite and UAV imagery together in one platform so agronomy teams, cooperatives, and regional agencies can monitor crop health across large acreage without manual field sweeps.',
      'Placeholder overview copy: Replace this paragraph with your live deployment story, supported sensors, client regions, and measurable seasonal outcomes whenever ready.',
    ],
    features: [
      {
        title: 'Multispectral NDVI Mapping',
        description: 'Generate color-graded vegetation vigor maps highlighting stress zones early.',
      },
      {
        title: 'Yield Forecasting Models',
        description: 'Track seasonal growth curves and estimate harvest volume by field block.',
      },
      {
        title: 'Boundary & Parcel Detection',
        description: 'Automatically segment farm boundaries and detect encroachment or land-use shifts.',
      },
      {
        title: 'Export-Ready GIS Layers',
        description: 'Download GeoTIFF, Shapefile, and GeoJSON outputs ready for downstream analytics.',
      },
    ],
    highlights: [
      'Supports Sentinel-2, Landsat, and custom drone flights',
      'Web dashboard with role-based regional access',
      'Automated change detection alerts',
      'Customizable reporting API',
    ],
  },
  {
    slug: 'glancegis',
    brand: 'GLANCEGIS',
    name: 'GlanceGIS Automation Suite',
    category: 'GIS Automation',
    tagline: 'Automated cadastral validation & QA',
    headline: 'How spatial teams automate cadastral validation & QA pipelines',
    summary:
      'Rule-driven topology checking, schema enforcement, and batch geodatabase processing designed for high-volume GIS production teams.',
    panelBg: '#1E5485',
    imageSrc: '/assets/Product/p2.png',
    stats: [
      { value: '5x', label: 'Faster topology validation runs' },
      { value: '99.5%', label: 'Peer-reviewed QA accuracy' },
      { value: '40+', label: 'Built-in geometry rule checks' },
    ],
    overview: [
      'GlanceGIS streamlines repetitive QA/QC tasks across cadastral, utility, and urban mapping projects — flagging slivers, overlaps, dangling lines, and attribute mismatches automatically before delivery.',
      'Placeholder overview copy: Add your supported ArcGIS/QGIS plugins, rule templates, licensing model, and enterprise integration notes here.',
    ],
    features: [
      {
        title: 'Batch Topology Validation',
        description: 'Run dozens of spatial rules across multi-tile geodatabases in minutes.',
      },
      {
        title: 'Schema & Attribute Checks',
        description: 'Enforce domain values, mandatory fields, and naming standards automatically.',
      },
      {
        title: 'Visual Error Heatmaps',
        description: 'Route flagged anomalies directly to analysts with tile-level tracking.',
      },
      {
        title: 'Automated Delivery Packaging',
        description: 'Generate verified client deliverables and QA summary logs with one click.',
      },
    ],
    highlights: [
      'Works alongside ArcMap, ArcGIS Pro, and QGIS workflows',
      'Tile-based team assignment and progress tracking',
      'Custom Python & ArcPy rule scripting support',
      'Audit-ready QA pass certificates',
    ],
  },
  {
    slug: 'medcare',
    brand: 'MEDCARE HMS',
    name: 'MedCare HMS & Pharmacy',
    category: 'Healthcare Operations',
    tagline: 'Hospital, lab & pharmacy platform',
    headline: 'Integrated hospital, diagnostic lab, and pharmacy management',
    summary:
      'Unified clinical workflows connecting OPD scheduling, patient records, diagnostic lab reporting, inventory, and billing in one interface.',
    panelBg: '#1D394B',
    imageSrc: '/assets/Product/p4.png',
    stats: [
      { value: '4+', label: 'Unified clinical & lab modules' },
      { value: '24/7', label: 'OPD, scheduling & billing sync' },
      { value: '100%', label: 'Paperless prescription flow' },
    ],
    overview: [
      'MedCare HMS helps clinics and multi-specialty hospitals replace disconnected spreadsheets with a single fast workspace shared by receptionists, doctors, lab technicians, and pharmacists.',
      'Placeholder overview copy: Update this section with deployment tiers, HL7/FHIR compliance notes, and customer testimonials when ready.',
    ],
    features: [
      {
        title: 'OPD & Appointment Desk',
        description: 'Streamlined patient intake, doctor slot scheduling, and digital queue management.',
      },
      {
        title: 'Diagnostic Lab Integration',
        description: 'Track sample collection, test workflows, and instant digital lab report release.',
      },
      {
        title: 'Pharmacy & Stock Control',
        description: 'Real-time batch expiry alerts, reorder thresholds, and prescription dispensing.',
      },
      {
        title: 'Unified Billing & Receipts',
        description: 'Consolidated invoicing across consultations, diagnostics, and pharmacy orders.',
      },
    ],
    highlights: [
      'Role-based access for doctors, staff, and admins',
      'Fast digital prescriptions and patient history lookup',
      'Automated low-stock and expiry notifications',
      'Cloud or on-premise deployment options',
    ],
  },
  {
    slug: 'commerce-gst',
    brand: 'COMMERCE HUB',
    name: 'Commerce & GST Billing Hub',
    category: 'Business Software',
    tagline: 'Storefront, CRM & GST billing',
    headline: 'Storefront, live inventory, CRM desk, and automated GST billing',
    summary:
      'End-to-end retail and distribution software combining sales orders, live stock tracking, customer support, and compliant GST invoicing.',
    panelBg: '#366684',
    imageSrc: '/assets/Product/p3.png',
    stats: [
      { value: '3x', label: 'Faster invoicing & dispatch' },
      { value: '100%', label: 'GST-ready billing workflows' },
      { value: '1', label: 'Unified stock & CRM dashboard' },
    ],
    overview: [
      'Commerce Hub eliminates manual reconciliation between sales counters, warehouses, and accounting teams by keeping inventory, orders, customer tickets, and GST invoices continuously in sync.',
      'Placeholder overview copy: Fill in pricing plans, e-invoicing connectors, ERP integrations, and mobile app availability here.',
    ],
    features: [
      {
        title: 'Automated GST Invoicing',
        description: 'Generate HSN-coded, tax-compliant invoices and monthly filing summaries instantly.',
      },
      {
        title: 'Live Inventory Sync',
        description: 'Monitor stock across branches and warehouses with real-time reorder alerts.',
      },
      {
        title: 'Integrated CRM Desk',
        description: 'Track customer orders, follow-ups, warranties, and support tickets in one timeline.',
      },
      {
        title: 'Sales & Margin Analytics',
        description: 'Monitor daily revenue, top SKUs, and receivable aging at a glance.',
      },
    ],
    highlights: [
      'Multi-branch warehouse and pricing support',
      'PDF & WhatsApp-ready invoice sharing',
      'Audit trail across purchases, returns, and adjustments',
      'Customizable dashboards for business owners',
    ],
  },
];
