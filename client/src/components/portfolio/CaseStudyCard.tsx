export type CaseStudyKPI = { value: string; label: string };

export type CaseStudy = {
  fileId: string;
  status: 'Active' | 'Complete';
  category: string;
  title: string;
  sub: string;
  context: string;
  objectives?: string[];
  channels: string[];
  results: string[];
  kpis: CaseStudyKPI[];
};

type Props = { study: CaseStudy };

export default function CaseStudyCard({ study }: Props) {
  const statusClass = study.status === 'Active' ? 'active' : 'complete';

  return (
    <article className="pf-card pf-reveal" data-testid={`case-${study.fileId}`} data-cursor-shape="hex">
      <span className="pfc-tl" />
      <span className="pfc-tr" />
      <span className="pfc-bl" />
      <span className="pfc-br" />

      <div className="pf-card-top">
        <span className="pf-card-id">{study.fileId}</span>
        <span className={`pf-status ${statusClass}`}>● {study.status}</span>
      </div>

      <div className="pf-card-cat">{study.category}</div>
      <h3 className="pf-card-title">{study.title}</h3>
      <p className="pf-card-sub">{study.sub}</p>

      <div className="pf-divider" style={{ margin: '4px 0 18px' }} />

      <p className="pf-card-desc">{study.context}</p>

      {study.objectives && study.objectives.length > 0 && (
        <>
          <div className="pf-divider" style={{ margin: '4px 0 18px' }} />

          <div className="pf-block-label">Objectives</div>
          <div className="pf-results" style={{ marginBottom: 18 }}>
            {study.objectives.map((o, i) => (
              <div key={i} className="pf-result">{o}</div>
            ))}
          </div>
        </>
      )}

      <div className="pf-divider" style={{ margin: '4px 0 18px' }} />

      <div className="pf-block-label">Channels</div>
      <div className="pf-pills" style={{ marginBottom: 18 }}>
        {study.channels.map((c) => (
          <span key={c} className="pf-pill">{c}</span>
        ))}
      </div>

      <div className="pf-divider" style={{ margin: '4px 0 18px' }} />

      <div className="pf-block-label">Results</div>
      <div className="pf-results" style={{ marginBottom: 20 }}>
        {study.results.map((r, i) => (
          <div key={i} className="pf-result">{r}</div>
        ))}
      </div>

      <div className="pf-divider" style={{ margin: 'auto 0 16px' }} />

      <div className="pf-kpis">
        {study.kpis.map((k) => (
          <div key={k.label} className="pf-kpi">
            <span className="pf-kpi-val">{k.value}</span>
            <span className="pf-kpi-lbl">{k.label}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
