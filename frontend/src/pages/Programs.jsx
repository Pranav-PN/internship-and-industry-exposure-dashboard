import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import { companies, programs } from "../data/siteData";

export default function Programs() {
  return (
    <PageWrapper>
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Program library"
            title="Explore all internship programs"
            copy="Browse programs directly, then open each one to see the company, role style, ideal fit, and how students talk about it."
          />
          <div className="card-grid wide">
            {programs.map((program) => {
              const company = companies.find((item) => item.slug === program.companySlug);
              return (
                <Link key={program.slug} to={`/programs/${program.slug}`} className="timeline-card card-link">
                  <div
                    className="image-tile"
                    style={{
                      backgroundImage: `url('${program.image}')`,
                      minHeight: 180,
                      marginBottom: 18,
                    }}
                  />
                  <p className="eyebrow">{company?.name} · {program.category}</p>
                  <h3>{program.title}</h3>
                  <p className="lead" style={{ fontSize: "1rem", marginTop: 12 }}>
                    {program.summary}
                  </p>
                  <div className="chip-row" style={{ marginTop: 14 }}>
                    <span className="chip">{program.duration}</span>
                    <span className="chip">{program.format}</span>
                    <span className="chip">{program.stipend}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
