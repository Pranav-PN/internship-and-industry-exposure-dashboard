import { Link, useParams } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import { companies, programs } from "../data/siteData";

export default function ProgramDetail() {
  const { programSlug } = useParams();
  const program = programs.find((item) => item.slug === programSlug);

  if (!program) {
    return (
      <PageWrapper>
        <section className="section"><div className="container"><div className="panel">Program not found.</div></div></section>
      </PageWrapper>
    );
  }

  const company = companies.find((item) => item.slug === program.companySlug);

  return (
    <PageWrapper>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-panel floating-panel">
            <p className="eyebrow">{company?.name} · {program.category}</p>
            <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}>{program.title}</h1>
            <p className="lead" style={{ marginTop: 18 }}>{program.summary}</p>
            <div className="chip-row" style={{ marginTop: 18 }}>
              <span className="chip">{program.duration}</span>
              <span className="chip">{program.format}</span>
              <span className="chip">{program.stipend}</span>
            </div>
          </div>
          <div className="image-tile" style={{ backgroundImage: `url('${program.image}')` }} />
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <div className="timeline-card">
            <SectionHeader eyebrow="Responsibilities" title="What the internship usually includes" />
            <ul className="detail-list">
              {program.responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="timeline-card">
            <SectionHeader eyebrow="Ideal fit" title="Who tends to enjoy it most" />
            <ul className="detail-list">
              {program.idealFor.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="cta-row" style={{ marginTop: 18 }}>
              <Link to={`/companies/${company?.slug}`} className="ghost-button">View company</Link>
              <Link to={`/reviews?company=${encodeURIComponent(company?.name || "")}&program=${encodeURIComponent(program.title)}`} className="primary-button">Review this program</Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
