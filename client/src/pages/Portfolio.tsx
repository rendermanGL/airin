import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

type Pillar = {
  id: string;
  fileId: string;
  filterKey: 'GTM' | 'BRAND' | 'PERFORMANCE' | 'COMMUNITY' | 'CREDENTIALS';
  category: string;
  title: string;
  description: string;
  href: string;
  fullWidth?: boolean;
};

const pillars: Pillar[] = [
  {
    id: 'gtm',
    fileId: 'FILE_GTM',
    filterKey: 'GTM',
    category: 'Go-to-market · Product launches',
    title: 'Go-To-Market and Product Launches',
    description:
      'New product introductions, seasonal activations, and market entry campaigns driving commercial impact across the UAE and GCC.',
    href: '/portfolio/go-to-market',
  },
  {
    id: 'bbs',
    fileId: 'FILE_BBS',
    filterKey: 'BRAND',
    category: 'Brand building · Storytelling',
    title: 'Brand Building and Storytelling',
    description:
      'Building brand presence, voice, and identity through creative campaigns and narrative-led marketing that drives long-term brand equity.',
    href: '/portfolio/brand-storytelling',
  },
  {
    id: 'pgm',
    fileId: 'FILE_PGM',
    filterKey: 'PERFORMANCE',
    category: 'Performance · Growth marketing',
    title: 'Performance and Growth Marketing',
    description:
      'Data-led campaign execution, channel innovation, and scalable growth systems across owned, earned, and third-party platforms.',
    href: '/portfolio/strategic-marketing',
  },
  {
    id: 'ce',
    fileId: 'FILE_CE',
    filterKey: 'COMMUNITY',
    category: 'Community · Engagement',
    title: 'Community and Engagement',
    description:
      'Influencer ecosystems, experiential activations, and community-led growth built through authentic relationships and long-term brand affinity.',
    href: '/portfolio/customer-engagement',
  },
  {
    id: 'cr',
    fileId: 'FILE_CR',
    filterKey: 'CREDENTIALS',
    category: 'Credentials · Recognition · Writing',
    title: 'Awards, Recognition and Writing',
    description:
      'Industry recognition, earned media value, and selected writing samples spanning press releases, award submissions, and email campaigns across the UAE and GCC.',
    href: '/portfolio/awards-recognition',
    fullWidth: true,
  },
];

const tabs = ['ALL', 'GTM', 'BRAND', 'PERFORMANCE', 'COMMUNITY', 'CREDENTIALS'] as const;
type Tab = typeof tabs[number];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<Tab>('ALL');

  const visible = useMemo(
    () => (activeTab === 'ALL' ? pillars : pillars.filter((p) => p.filterKey === activeTab)),
    [activeTab],
  );

  useEffect(() => {
    const reveals = document.querySelectorAll('.pf-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeTab]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar />

      <main className="pf-page">
        <div className="pf-wrap">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="pf-sec-label">
              <span className="pf-mark">//</span>
              CASE FILES · ACTIVE PORTFOLIO
            </div>
            <h1 className="pf-h1">Portfolio</h1>
            <p className="pf-desc">
              Six plus years of brand and growth marketing across consumer, lifestyle, and
              tech-enabled enterprise environments in the UAE and GCC. Five disciplines.
              Selected case studies. Each file opens into a deeper layer of portfolio content.
            </p>

            <div className="pf-tabs" role="tablist" aria-label="Portfolio filters">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={`pf-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                  data-testid={`tab-${tab.toLowerCase()}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="pf-divider" />
          </motion.div>

          <div className="pf-grid">
            {visible.map((p, index) => (
              <Link
                key={p.id}
                href={p.href}
                className={`pf-card pf-reveal ${p.fullWidth ? 'pf-span-2' : ''}`}
                style={{ transitionDelay: `${index * 80}ms` }}
                data-testid={`pillar-${p.id}`}
                data-cursor-shape={p.fullWidth ? "brackets" : "hex"}
              >
                <span className="pfc-tl" />
                <span className="pfc-tr" />
                <span className="pfc-bl" />
                <span className="pfc-br" />

                <div className="pf-card-id">{p.fileId}</div>
                <div className="pf-card-cat">{p.category}</div>
                <h3 className="pf-card-title">{p.title}</h3>
                <p className="pf-card-desc">{p.description}</p>

                <div className="pf-card-foot">
                  <span className="pf-card-link">Open File →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
