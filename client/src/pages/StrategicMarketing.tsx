import PillarPageLayout from '@/components/portfolio/PillarPageLayout';
import type { CaseStudy } from '@/components/portfolio/CaseStudyCard';

const studies: CaseStudy[] = [
  {
    fileId: 'FILE_PGM_001',
    status: 'Complete',
    category: 'Performance marketing strategy and execution',
    title: 'Performance Marketing at Scale Across a Multi-Brand Portfolio',
    sub: 'Kitopi · June 2023 to January 2025 · UAE, GCC',
    context:
      'Performance marketing was central to driving commercial outcomes across a multi-brand portfolio within a tech-enabled environment. Led performance strategy across multiple brands — developed campaign frameworks, audience segmentation, and messaging strategies. Delivered regular reporting to senior leadership.',
    objectives: [
      'Lead performance marketing strategy across multiple brands in a high-accountability environment',
      'Develop audience strategies and messaging frameworks to maximise paid channel ROI',
      'Deliver regular C-suite reporting with data-driven insights and forward strategic recommendations',
    ],
    channels: [
      'Paid social campaigns',
      'Aggregator promotions',
      'WhatsApp campaigns',
      'Performance reporting systems',
    ],
    results: [
      '30% YoY sales growth across the portfolio',
      '3x ROAS on brand campaigns and up to 13x on tactical campaigns',
      '33% increase in sales within a single quarter',
    ],
    kpis: [
      { value: '30%', label: 'YoY growth' },
      { value: '13x', label: 'Peak ROAS' },
      { value: '33%', label: 'Quarterly uplift' },
    ],
  },
  {
    fileId: 'FILE_PGM_002',
    status: 'Active',
    category: 'Channel development and growth infrastructure',
    title: 'Channel Activation and Communications Ecosystem Build',
    sub: 'Black Sheep Coffee · 2025 to Present · UAE, GCC',
    context:
      'Led the expansion of Black Sheep Coffee\'s communication ecosystem by activating new high-impact channels and building a structured, repeatable system across owned and third-party platforms. Identified untapped opportunities within existing agreements to unlock high-visibility placements.',
    objectives: [
      'Unlock high-impact third-party channels to extend brand visibility beyond social media',
      'Build and operationalise owned media channels from scratch with a consistent communications cadence',
      'Establish a structured PR and earned media programme to drive brand credibility and coverage',
    ],
    channels: [
      'Digital OOH placements',
      'Third-party app push notifications',
      'Owned app push notifications',
      'Email marketing',
    ],
    results: [
      'First OOH presence established with a recurring quarterly cadence',
      'Two high-impact third-party communication channels activated',
      'Owned media channels built and fully operationalised',
    ],
    kpis: [
      { value: 'OOH', label: 'First presence' },
      { value: '02', label: 'New channels' },
      { value: 'Active', label: 'Status' },
    ],
  },
  {
    fileId: 'FILE_PGM_003',
    status: 'Complete',
    category: 'Tactical performance campaign',
    title: 'Seasonal Performance Campaign — Summer Detox Range',
    sub: 'Wild & The Moon · Summer 2021 to 2022 · UAE',
    context:
      'Summer slowdown required a conversion-led campaign without compromising brand positioning. Developed and executed a targeted performance campaign with a time-bound promotional mechanic designed to drive sales during a traditionally low-traffic period.',
    objectives: [
      'Drive incremental revenue during a traditionally low-performing trading period',
      'Use a clear promotional mechanic to create urgency without diluting brand perception',
      'Validate the effectiveness of time-bound value-led campaigns for future seasonal planning',
    ],
    channels: [
      'Paid digital',
      'Social advertising',
      'Email marketing',
      'In-store activation',
    ],
    results: [
      '10x ROAS from approximately 1,000 EUR media spend',
      'Conversion-led results achieved without compromising brand positioning',
    ],
    kpis: [
      { value: '10x', label: 'ROAS' },
      { value: '~1K EUR', label: 'Spend' },
      { value: 'Complete', label: 'Status' },
    ],
  },
];

export default function StrategicMarketing() {
  return (
    <PillarPageLayout
      fileLabel="FILE_PGM"
      pillarLabel="PERFORMANCE MARKETING"
      title="Performance and Growth Marketing"
      description="Data-led campaign execution, channel innovation, and scalable growth systems across owned, earned, and third-party platforms."
      studies={studies}
    />
  );
}
