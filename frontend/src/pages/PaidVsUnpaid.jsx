import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import { comparisonDeck, comparisonMoments } from "../data/siteData";

export default function PaidVsUnpaid() {
  return (
    <PageWrapper>
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Compensation comparison"
            title="Paid vs unpaid, compared like experiences"
            copy="This page avoids the usual binary graph treatment. Instead, it compares how the internship often feels in practice: ownership, confidence, and future leverage."
          />
          <div className="card-grid wide">
            {comparisonDeck.map((card) => (
              <article key={card.title} className="timeline-card">
                <div
                  className="image-tile"
                  style={{
                    backgroundImage: `url('${card.image}')`,
                    minHeight: 200,
                    marginBottom: 18,
                  }}
                />
                <p className="eyebrow">{card.share}</p>
                <h3>{card.title}</h3>
                <p className="lead" style={{ fontSize: "1rem", marginTop: 12 }}>
                  {card.angle}
                </p>
                <ul className="comparison-list">
                  {card.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Head-to-head"
            title="What students feel most clearly"
          />
          <div className="list-stack">
            {comparisonMoments.map((row) => (
              <div key={row.label} className="comparison-row">
                <strong>{row.label}</strong>
                <span className="comparison-value paid">{row.paid}</span>
                <span className="comparison-value unpaid">{row.unpaid}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
