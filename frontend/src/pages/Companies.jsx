import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import { Link } from "react-router-dom";
import { companyCards } from "../data/siteData";

export default function Companies() {
  return (
    <PageWrapper>
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Company dossiers"
            title="Read companies like environments, not just logos"
            copy="These cards are written more like character sketches: what kind of work they hold, how they feel, and why students keep mentioning them."
          />
          <div className="card-grid wide">
            {companyCards.map((company) => (
              <Link key={company.slug} to={`/companies/${company.slug}`} className="timeline-card card-link">
                <p className="eyebrow">{company.sector}</p>
                <h3>{company.name}</h3>
                <p className="subtle" style={{ marginTop: 8 }}>{company.focus}</p>
                <p className="lead" style={{ fontSize: "1rem", marginTop: 12 }}>
                  {company.note}
                </p>
                <div className="chip-row" style={{ marginTop: 14 }}>
                  <span className="chip">{company.atmosphere}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
