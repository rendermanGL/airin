import PillarPageLayout from '@/components/portfolio/PillarPageLayout';
import type { CaseStudy } from '@/components/portfolio/CaseStudyCard';

const studies: CaseStudy[] = [
  {
    fileId: 'FILE_GTM_001',
    status: 'Active',
    category: 'Ongoing product launch series',
    title: 'Product Launch Programme',
    sub: 'Black Sheep Coffee · April 2025 to Present · UAE, GCC',
    context:
      'Joined Black Sheep Coffee as the sole GCC marketing lead, establishing the campaign framework, content ecosystem, and end-to-end launch process from the ground up. From April 2025 onwards all product launches have been planned and executed in-house within a lean structure and minimal reliance on paid media.',
    objectives: [
      'Establish an end-to-end campaign and launch framework for the GCC market from the ground up',
      'Execute a consistent programme of seasonal, experimental, and culturally relevant product introductions',
      'Drive commercial results across every launch with minimal reliance on paid media',
    ],
    channels: [
      'Organic social',
      'Creator and UGC',
      'In-store POS',
      'PR and earned media',
      'On-ground activations',
      'App push notifications',
      'Email marketing',
    ],
    results: [
      'First structured brand campaign delivered 5x ROAS',
      'Product launches consistently achieved 5 to 8x ROAS',
      'Select products contributing up to 13% of total sales mix',
      'Multiple all-time sales records broken',
    ],
    kpis: [
      { value: '8x', label: 'Peak ROAS' },
      { value: '13%', label: 'Sales mix' },
      { value: 'AED 41K', label: 'Record day' },
    ],
  },
  {
    fileId: 'FILE_GTM_002',
    status: 'Complete',
    category: 'Integrated brand and product launch campaign',
    title: 'Above the Line Brand Launch Campaign',
    sub: 'Kitopi · Conceptualised 2024, launched January 2025 · UAE',
    context:
      'A key brand within the Kitopi portfolio had been built primarily through performance channels. The opportunity was to expand beyond this and establish stronger top-of-funnel brand presence. Led the brand\'s first above-the-line campaign built around a radio-led concept.',
    objectives: [
      'Introduce the brand\'s first ever above the line campaign format',
      'Establish a scalable creative approach bridging brand awareness and performance marketing',
      'Prove that ATL channels could drive measurable commercial impact alongside digital',
    ],
    channels: [
      'Radio',
      'Video and paid social (Meta and TikTok)',
      'Influencer marketing',
      'WhatsApp',
      'PR',
      'In-store',
      'Organic social',
    ],
    results: [
      '5x ROAS across the campaign',
      '500,000+ video views',
      'First ATL format established as a scalable creative benchmark bridging brand awareness and performance',
    ],
    kpis: [
      { value: '5x', label: 'ROAS' },
      { value: '500K+', label: 'Video views' },
      { value: '07', label: 'Channels' },
    ],
  },
  {
    fileId: 'FILE_GTM_003',
    status: 'Complete',
    category: 'Multi-market creative coordination',
    title: 'GCC Multi-Market Creative Coordination',
    sub: 'Kitopi · June 2023 to January 2025 · UAE, Saudi Arabia, Bahrain',
    context:
      'As part of managing a multi-brand portfolio at Kitopi, led creative coordination and campaign support for brand activations across Saudi Arabia and Bahrain. Each market required careful adaptation of campaign assets, messaging, and execution to align with local audience behaviour and cultural nuances.',
    objectives: [
      'Lead creative development and collateral adaptation for the Saudi Arabia market entry campaign',
      'Provide campaign support and coordination for Bahrain activations',
      'Ensure brand consistency across all creative assets and markets simultaneously',
    ],
    channels: [
      'Campaign asset development',
      'Cross-market coordination',
      'In-market briefing and execution alignment',
      'Brand consistency management',
    ],
    results: [
      'Enabled consistent campaign execution across multiple markets with aligned creative output',
      'Strengthened operational coordination between central and local marketing teams',
      'Cross-market creative thinking and cultural adaptation demonstrated',
    ],
    kpis: [
      { value: '03', label: 'Markets' },
      { value: 'UAE · KSA · BH', label: 'Coverage' },
      { value: 'Creative', label: 'Coordination' },
    ],
  },
  {
    fileId: 'FILE_GTM_004',
    status: 'Complete',
    category: 'New channel development and direct response',
    title: 'WhatsApp Segmentation Campaign',
    sub: 'Kitopi · 2023 to 2024 · UAE',
    context:
      'The brand relied heavily on aggregator platforms and paid social for acquisition and retention. Identified WhatsApp as a high-potential channel and developed a segmentation-based direct response strategy. Structured audiences into first-time users, repeat customers, and churned users, each with tailored messaging and incentives.',
    objectives: [
      'Identify and test WhatsApp as a new direct response marketing channel',
      'Build a structured customer segmentation approach to maximise campaign relevance',
      'Validate results and establish a replicable framework for future campaigns',
    ],
    channels: [
      'WhatsApp direct messaging',
      'Customer segmentation (3 audience types)',
      'Weekly campaign execution',
      'Data-led messaging optimisation',
    ],
    results: [
      '27x ROAS — the highest-performing channel within the portfolio',
      '42% uplift in menu views across aggregator platforms',
      'Scalable and repeatable direct response framework established',
    ],
    kpis: [
      { value: '27x', label: 'ROAS' },
      { value: '+42%', label: 'Menu views' },
      { value: '03', label: 'Segments' },
    ],
  },
];

export default function GoToMarketPage() {
  return (
    <PillarPageLayout
      fileLabel="FILE_GTM"
      pillarLabel="GO-TO-MARKET"
      title="Go-To-Market and Product Launches"
      description="New product introductions, seasonal activations, and market entry campaigns designed to drive immediate commercial impact and long-term brand relevance across the UAE and GCC markets."
      studies={studies}
    />
  );
}
