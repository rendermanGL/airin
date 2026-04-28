import PillarPageLayout from '@/components/portfolio/PillarPageLayout';
import type { CaseStudy } from '@/components/portfolio/CaseStudyCard';

const studies: CaseStudy[] = [
  {
    fileId: 'FILE_AW_001',
    status: 'Complete',
    category: 'Industry recognition · 2020',
    title: 'Favorite Vegan Friendly Cafe',
    sub: 'Wild & The Moon · 2020 · UAE',
    context:
      'Recognised by FACT Magazine as a leading vegan friendly cafe in the UAE, reflecting strong brand positioning within the plant-based and wellness segment during the brand\'s early growth phase.',
    channels: [
      'PR and media outreach',
      'Brand storytelling',
      'Editorial relationships',
    ],
    results: [
      'FACT Magazine — Favorite Vegan Friendly Cafe',
      'Strengthened brand credibility within the wellness and lifestyle segment',
    ],
    kpis: [
      { value: '01', label: 'Award' },
      { value: 'FACT', label: 'Publication' },
      { value: '2020', label: 'Year' },
    ],
  },
  {
    fileId: 'FILE_AW_002',
    status: 'Complete',
    category: 'Industry recognition · 2021',
    title: 'Multi-Publication Recognition',
    sub: 'Wild & The Moon · 2021 · UAE',
    context:
      'A breakout year of recognition spanning multiple publications across Dubai and Abu Dhabi, reinforcing the brand as a regional leader in healthy eating and vegan friendly dining.',
    channels: [
      'PR and editorial coverage',
      'Award submissions',
      'Industry relationships',
    ],
    results: [
      'FACT Magazine — Best Vegan Friendly Cafe Dubai',
      'WhatsOn Dubai — Favorite Healthy Eating Restaurant',
      'WhatsOn Abu Dhabi — Favorite Healthy Eating Restaurant',
      'Leaders F&B — Leading Cafe',
    ],
    kpis: [
      { value: '04', label: 'Awards' },
      { value: 'UAE', label: 'Coverage' },
      { value: '2021', label: 'Year' },
    ],
  },
  {
    fileId: 'FILE_AW_003',
    status: 'Complete',
    category: 'Sustainability and ethical recognition · 2022',
    title: 'Dubai Green Star and PETA Awards',
    sub: 'Wild & The Moon · 2022 · UAE, Global',
    context:
      'Recognition shifted toward sustainability and ethical positioning, with the brand acknowledged by both regional sustainability programmes and global ethical organisations for its plant-based, environmentally conscious approach.',
    channels: [
      'Award submissions',
      'Sustainability storytelling',
      'PR and earned media',
    ],
    results: [
      'Dubai Green Star Awards',
      'PETA Awards',
      'Positioned the brand as a leader in sustainable and ethical dining',
    ],
    kpis: [
      { value: '02', label: 'Awards' },
      { value: 'Sustain.', label: 'Focus' },
      { value: '2022', label: 'Year' },
    ],
  },
];

export default function AwardsRecognition() {
  return (
    <PillarPageLayout
      fileLabel="FILE_AW"
      pillarLabel="AWARDS AND RECOGNITION"
      title="Awards, Recognition and Writing"
      description="Industry recognition, earned media value, and selected writing samples spanning press releases, award submissions, and email campaigns across the UAE and GCC."
      studies={studies}
    />
  );
}
