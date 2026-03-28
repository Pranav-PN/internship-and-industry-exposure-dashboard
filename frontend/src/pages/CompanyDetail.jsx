import { Link, useParams } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import { companies, programs } from "../data/siteData";

export default function CompanyDetail() {
  const { companySlug } = useParams();
  const company = companies.find((item) => item.slug === companySlug);

  if (!company) {
    return (
      <PageWrapper>
        <section className="section"><div className="container"><div className="panel">Company not found.</div></div></section>
      </PageWrapper>
    );
  }

  const companyPrograms = programs.filter((program) => program.companySlug === company.slug);

  return (
    <PageWrapper>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-panel floating-panel">
            <p className="eyebrow">{company.sector}</p>
            <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}>{company.name}</h1>
            <p className="lead" style={{ marginTop: 18 }}>{company.overview}</p>
            <div className="chip-row" style={{ marginTop: 18 }}>
              <span className="chip">{company.headquarters}</span>
              <span className="chip">{company.model}</span>
              <span className="chip">{company.internshipStyle}</span>
            </div>
          </div>
          <div className="image-tile" style={{ backgroundImage: `url('${company.image}')` }} />
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <div className="timeline-card">
            <SectionHeader eyebrow="Why students like it" title="Core company feel" />
            <p className="lead" style={{ fontSize: "1rem" }}>{company.note}</p>
            <ul className="detail-list">
              {company.perks.map((perk) => <li key={perk}>{perk}</li>)}
            </ul>
          </div>
          <div className="timeline-card">
            <SectionHeader eyebrow="Open routes" title="Internship programs under this company" />
            <div className="list-stack">
              {companyPrograms.map((program) => (
                <Link key={program.slug} to={`/programs/${program.slug}`} className="application-card card-link">
                  <strong>{program.title}</strong>
                  <div className="subtle">{program.category} · {program.duration} · {program.format}</div>
                </Link>
              ))}
            </div>
            <div className="cta-row" style={{ marginTop: 18 }}>
              <Link to={`/reviews?company=${encodeURIComponent(company.name)}`} className="primary-button">Review this company</Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
