import PillarPageLayout from '@/components/portfolio/PillarPageLayout';
import type { CaseStudy } from '@/components/portfolio/CaseStudyCard';

const studies: CaseStudy[] = [
  {
    fileId: 'FILE_BBS_001',
    status: 'Active',
    category: 'Brand building and content strategy',
    title: 'Building Brand Presence in the GCC',
    sub: 'Black Sheep Coffee · April 2025 to Present · UAE, GCC',
    context:
      'A globally recognised brand entering the GCC without a defined regional voice or content system. Built the regional Social Media Toolkit integrating global guidelines with local relevance. Established a team-led content format, introduced leadership storytelling, and directed creative strategy across all channels.',
    objectives: [
      'Build the regional brand framework, content strategy, and agency structure from the ground up',
      'Establish a local brand playbook integrating global standards with GCC market requirements',
      'Develop authentic brand storytelling that drives community connection and brand credibility',
    ],
    channels: [
      'Social media',
      'Influencer ecosystem',
      'PR',
      'Leadership content',
      'Brand partnerships',
    ],
    results: [
      '150%+ engagement uplift across social channels',
      'First regional playbook adopted across GCC and shared globally by leadership',
      'First GCC brand collaborations established',
    ],
    kpis: [
      { value: '150%+', label: 'Engagement uplift' },
      { value: 'GCC', label: 'Regional playbook' },
      { value: 'Active', label: 'Status' },
    ],
  },
  {
    fileId: 'FILE_BBS_002',
    status: 'Complete',
    category: 'Brand building and digital growth',
    title: 'Building Regional Brand Presence and Digital Identity',
    sub: 'Wild & The Moon · October 2020 to May 2023 · UAE, KSA, France, Netherlands',
    context:
      'Brand with strong physical presence but limited digital identity and community in the GCC. Built digital presence from zero — developed content strategy, scaled creator ecosystem, led brand collaborations, and supported multi-market campaigns across four markets.',
    objectives: [
      'Build the brand\'s digital presence and social media identity from zero in the GCC market',
      'Establish a creator ecosystem to drive consistent organic content and community growth',
      'Expand brand reach through collaborations and multi-market campaign coordination',
    ],
    channels: [
      'Social media',
      'Influencer ecosystem',
      'Brand collaborations',
      'Experiential activations',
      'PR',
    ],
    results: [
      '13,000+ organic followers built from zero',
      'Expanded brand reach across four markets',
      'Contributed to 23% YoY growth across 17+ store locations',
    ],
    kpis: [
      { value: '13K+', label: 'Organic followers' },
      { value: '23%', label: 'YoY growth' },
      { value: '17+', label: 'Stores' },
    ],
  },
  {
    fileId: 'FILE_BBS_003',
    status: 'Complete',
    category: 'Brand marketing and creative development',
    title: 'Brand Identity and Campaign Storytelling Across a Multi-Brand Portfolio',
    sub: 'Kitopi · June 2023 to January 2025 · UAE, GCC',
    context:
      'Managing multiple brands within the Kitopi portfolio required building distinct identities and ensuring consistent storytelling across each concept while maintaining commercial performance. Developed brand positioning and campaign narratives across multiple brands, aligned with creative and culinary teams to ensure product storytelling matched brand identity.',
    objectives: [
      'Develop distinct brand positioning and campaign narratives across a multi-brand portfolio',
      'Maintain consistent storytelling across social, aggregator, and in-store touchpoints simultaneously',
      'Align product storytelling with brand identity through close collaboration with creative and culinary teams',
    ],
    channels: [
      'Content strategy',
      'Aggregator platform optimisation',
      'Campaign storytelling',
      'Digital and in-store channels',
    ],
    results: [
      'Improved brand clarity and consistency across multiple concepts',
      'Supported portfolio-wide growth through stronger storytelling alignment',
      'Consistent brand presence maintained across all customer touchpoints',
    ],
    kpis: [
      { value: 'Multi', label: 'Brand portfolio' },
      { value: 'UAE · GCC', label: 'Markets' },
      { value: 'Complete', label: 'Status' },
    ],
  },
];

export default function BrandStorytelling() {
  return (
    <PillarPageLayout
      fileLabel="FILE_BBS"
      pillarLabel="BRAND BUILDING"
      title="Brand Building and Storytelling"
      description="Building brand presence, voice, and identity through creative campaigns and narrative-led marketing that drives long-term brand equity."
      studies={studies}
    />
  );
}
