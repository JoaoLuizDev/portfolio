const techTerms = [
  "AWS",
  "ORACLE",
  "GCP",
  "AZURE",
  "DOCKER",
  "TERRAFORM",
  "KUBERNETES",
  "PYTHON",
  "CI/CD",
  "FINOPS",
  "LINUX",
  "OBSERVABILIDADE",
  "PROMETHEUS",
  "GRAFANA",
  "AUTOMAÇÃO",
  "ZIMBRA",
];

const repeatedTerms = [...techTerms, ...techTerms];

export const TechStackMarqueeSection = (): JSX.Element => {
  return (
    <section className="relative w-full tech-marquee-wrapper" aria-label="Tech stack marquee bar">
      <style>{`
        .tech-marquee-wrapper {
          overflow: hidden;
          background: #0a0f18;
          border-top: 1px solid rgba(126, 145, 185, 0.24);
          border-bottom: 1px solid rgba(126, 145, 185, 0.24);
        }

        .tech-marquee-track {
          width: max-content;
          display: flex;
          align-items: center;
          white-space: nowrap;
          will-change: transform;
          animation: tech-marquee 42s linear infinite;
          padding: 14px 0;
        }

        .tech-marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-right: 44px;
          color: #93a6cb;
          font-size: 16px;
          letter-spacing: 0.17em;
          font-weight: 400;
          line-height: 1;
          text-transform: uppercase;
          font-family: "JetBrains Mono", "Fira Code", "SFMono-Regular", ui-monospace, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        }

        .tech-marquee-icon {
          width: 9px;
          height: 9px;
          color: #00f2d0;
          flex-shrink: 0;
        }

        @keyframes tech-marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 1024px) {
          .tech-marquee-track {
            padding: 12px 0;
            animation-duration: 34s;
          }

          .tech-marquee-item {
            font-size: 13px;
            letter-spacing: 0.15em;
            margin-right: 32px;
            gap: 8px;
          }

          .tech-marquee-icon {
            width: 7px;
            height: 7px;
          }
        }
      `}</style>

      <div className="tech-marquee-track" role="presentation" aria-hidden="true">
        {repeatedTerms.map((term, index) => (
          <span key={`${term}-${index}`} className="tech-marquee-item">
            <svg
              viewBox="0 0 10 10"
              className="tech-marquee-icon"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M5 0L6.35 3.65L10 5L6.35 6.35L5 10L3.65 6.35L0 5L3.65 3.65L5 0Z" fill="currentColor" />
            </svg>
            {term}
          </span>
        ))}
      </div>
    </section>
  );
};
