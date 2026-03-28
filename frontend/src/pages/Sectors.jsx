import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import { sectors } from "../data/siteData";

export default function Sectors() {
  return (
    <PageWrapper>
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Sector atlas"
            title="A more editorial look at the market"
            copy="Each sector card behaves more like a mini spread: visual mood, share, movement, and one useful observation."
          />
          <div className="masonry-grid">
            {sectors.map((sector, index) => (
              <article
                key={sector.name}
                className={`timeline-card masonry-card ${index % 3 === 0 ? "wide" : ""}`}
              >
                <div
                  className="image-tile"
                  style={{
                    backgroundImage: `url('${sector.image}')`,
                    minHeight: index % 3 === 0 ? 250 : 180,
                    marginBottom: 18,
                  }}
                />
                <p className="eyebrow">{sector.trend} movement</p>
                <h3>{sector.name}</h3>
                <div className="metric" style={{ marginTop: 8 }}>{sector.share}%</div>
                <p className="lead" style={{ fontSize: "1rem", marginTop: 10 }}>
                  {sector.insight}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
