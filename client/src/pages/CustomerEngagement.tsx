import PillarPageLayout from '@/components/portfolio/PillarPageLayout';
import type { CaseStudy } from '@/components/portfolio/CaseStudyCard';

const studies: CaseStudy[] = [
  {
    fileId: 'FILE_CE_001',
    status: 'Active',
    category: 'Influencer and community marketing',
    title: 'Creator Ecosystem and Community Growth Programme',
    sub: 'Black Sheep Coffee · April 2025 to Present · UAE, GCC',
    context:
      'Built a scalable creator ecosystem focused on long-term relationships and consistent engagement. Designed and implemented a barter-first creator model. Established ambassador-style engagement and shifted content toward team-led, personality-driven formats.',
    objectives: [
      'Build a structured barter-first creator programme focused on long-term brand relationships',
      'Establish a consistent monthly cadence of creator engagement and organic content output',
      'Drive community growth through experiential activations and on-ground brand moments',
    ],
    channels: [
      'Creator ecosystem',
      'Organic social',
      'Ambassador network',
      'Community activations',
    ],
    results: [
      '500+ creators activated generating 1,000+ pieces of content',
      '6.2M+ organic views during peak period',
      'Barter-first model established as a scalable, low-cost acquisition system',
    ],
    kpis: [
      { value: '500+', label: 'Creators' },
      { value: '1,000+', label: 'Content pieces' },
      { value: '6.2M+', label: 'Organic views' },
    ],
  },
  {
    fileId: 'FILE_CE_002',
    status: 'Complete',
    category: 'Experiential and community marketing',
    title: 'Community Building, Experiential Events, and Brand Collaborations',
    sub: 'Wild & The Moon · October 2020 to May 2023 · UAE, KSA',
    context:
      'Expanded the brand beyond a quick-service format into experience-led engagement aligned with its wellness positioning. Planned and executed experiential programmes including workshops, collaborations, and activations. Launched a Ramadan supper club format and developed educational event formats with wellness partners.',
    channels: [
      'Experiential events',
      'Brand partnerships',
      'Influencer engagement',
      'PR',
      'Social amplification',
    ],
    results: [
      'Increased event attendance and footfall across activations',
      'PR coverage secured across UAE lifestyle publications',
      'Brand positioning strengthened within wellness communities',
    ],
    kpis: [
      { value: 'UAE · KSA', label: 'Markets' },
      { value: 'PR', label: 'Coverage secured' },
      { value: 'Complete', label: 'Status' },
    ],
  },
  {
    fileId: 'FILE_CE_003',
    status: 'Complete',
    category: 'Experience marketing and in-store activation',
    title: 'In-Store Experience and Community Activation',
    sub: 'Kitopi · 2023 · UAE',
    context:
      'Developed and executed an in-store activation designed to increase footfall, drive organic engagement, and create a memorable brand experience within a high-traffic retail environment. The concept centred around personalised caricature illustrations on coffee cups, transforming a standard purchase into a shareable brand interaction.',
    objectives: [
      'Drive significant footfall and in-store traffic through a memorable and shareable activation mechanic',
      'Generate organic digital buzz through influencer engagement and UGC without paid amplification',
      'Secure earned media coverage in top-tier UAE publications to elevate brand credibility',
    ],
    channels: [
      'In-store activation',
      'UGC and organic social',
      'Influencer engagement',
      'PR and editorial coverage',
    ],
    results: [
      '45% increase in social engagement',
      '65% uplift in in-store foot traffic',
      'Coverage secured across Time Out Dubai and What\'s On',
      '50+ creators engaged generating organic content',
    ],
    kpis: [
      { value: '+65%', label: 'Foot traffic' },
      { value: '+45%', label: 'Social engagement' },
      { value: '50+', label: 'Creators' },
    ],
  },
  {
    fileId: 'FILE_CE_004',
    status: 'Complete',
    category: 'Brand partnerships and experiential marketing',
    title: 'Brand Collaborations and Large Scale Event Activations',
    sub: 'Kitopi · June 2023 to January 2025 · UAE',
    context:
      'Opportunity to extend brand presence beyond delivery platforms through high-visibility partnerships and event activations. Led co-branded campaigns and coordinated activations at major events. Managed end-to-end execution across partnerships and events.',
    objectives: [
      'Elevate brand presence beyond delivery platforms through high-visibility partnerships',
      'Create branded in-store and on-ground experiences to drive footfall and community engagement',
      'Secure brand presence at the UAE\'s highest-profile annual events',
    ],
    channels: [
      'In-store experiences',
      'Event activations',
      'Co-branded campaigns',
      'Social amplification',
    ],
    results: [
      'Brand presence secured at Formula One Abu Dhabi and COP28',
      'Co-branded partnerships with Red Bull and Humantra delivered strong visibility',
      'Contributed to portfolio-wide growth through partnership and event marketing',
    ],
    kpis: [
      { value: 'F1 · COP28', label: 'Events' },
      { value: '02', label: 'Brand partners' },
      { value: 'Complete', label: 'Status' },
    ],
  },
];

export default function CustomerEngagement() {
  return (
    <PillarPageLayout
      fileLabel="FILE_CE"
      pillarLabel="COMMUNITY AND ENGAGEMENT"
      title="Community and Engagement"
      description="Community-led growth through creators, activations, and partnerships built on authentic relationships and long-term brand affinity."
      studies={studies}
    />
  );
}
