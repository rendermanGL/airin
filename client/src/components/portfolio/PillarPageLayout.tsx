import { useEffect, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudyCard, { type CaseStudy } from './CaseStudyCard';

type Props = {
  fileLabel: string;
  pillarLabel: string;
  title: string;
  description: string;
  studies: CaseStudy[];
};

export default function PillarPageLayout({
  fileLabel,
  pillarLabel,
  title,
  description,
  studies,
}: Props) {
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
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [studies.length]);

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
            <Link href="/portfolio" className="pf-back" data-testid="link-back-portfolio">
              ← Portfolio
            </Link>

            <div className="pf-sec-label">
              <span className="pf-mark">//</span>
              {fileLabel} · {pillarLabel}
            </div>
            <h1 className="pf-h1">{title}</h1>
            <p className="pf-desc">{description}</p>

            <div className="pf-divider" />
          </motion.div>

          <div className="pf-grid">
            {studies.map((s, i) => (
              <motion.div
                key={s.fileId}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut', delay: i * 0.08 }}
                style={{ display: 'contents' }}
              >
                <CaseStudyCard study={s} />
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
