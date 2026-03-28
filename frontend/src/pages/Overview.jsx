import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import { signalBands, stats, stories } from "../data/siteData";

export default function Overview() {
  return (
    <PageWrapper hero>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-panel floating-panel">
            <p className="eyebrow">Positive signal map for internship seekers</p>
            <h1>
              A clearer,
              <br />
              warmer way
              <br />
              to compare roles.
            </h1>
            <p className="lead" style={{ marginTop: 18 }}>
              InternInsight is designed less like a dashboard and more like a
              thoughtful field guide. Instead of default charts, it compares
              internship life through momentum, team quality, learning texture,
              and student stories.
            </p>
            <div className="cta-row" style={{ marginTop: 24 }}>
              <Link to="/register" className="primary-button">
                Enter the workspace
              </Link>
              <Link to="/paid-vs-unpaid" className="ghost-button">
                Compare role types
              </Link>
            </div>
          </div>
          <div
            className="image-tile hero-visual"
            style={{ backgroundImage: "url('/images/aurora-path.svg')" }}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid wide">
            {stats.map((stat) => (
              <article key={stat.label} className="card">
                <div className="metric">{stat.value}</div>
                <div style={{ fontWeight: 700, marginTop: 6 }}>{stat.label}</div>
                <p className="subtle" style={{ marginTop: 8 }}>
                  {stat.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="A different comparison language"
            title="Three lenses students actually care about"
            copy="These sections replace basic pie-chart thinking with a more human way to compare the internship search."
          />
          <div className="card-grid wide">
            {signalBands.map((band) => (
              <article key={band.title} className="signal-card">
                <p className="eyebrow">{band.title}</p>
                <h3>{band.summary}</h3>
                <ul>
                  {band.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container masonry-grid">
          <article className="timeline-card masonry-card wide">
            <p className="eyebrow">Search rhythm</p>
            <h2 style={{ marginBottom: 14 }}>Think in phases, not panic spikes</h2>
            <p className="lead">
              The healthiest searches move through four emotional stages:
              curiosity, filtering, proof-building, and confident decision
              making. Good tools support that emotional arc instead of feeding
              overwhelm.
            </p>
            <div className="step-lane" style={{ marginTop: 18 }}>
              {["Notice patterns", "Shortlist intentionally", "Build visible proof", "Choose with confidence"].map((step) => (
                <div className="step-chip" key={step}>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </article>
          <article
            className="image-tile masonry-card tall"
            style={{ backgroundImage: "url('/images/campus-wave.svg')" }}
          />
          <article className="timeline-card masonry-card">
            <p className="eyebrow">Student truth</p>
            <h3 style={{ marginBottom: 10 }}>What changes outcomes most</h3>
            <p className="story-quote">
              “Once I stopped applying to everything and started comparing
              learning quality, my choices got calmer and stronger.”
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Human touch"
            title="Three voices from the inside"
            copy="These short moments give the site a little more life than raw metrics alone can."
          />
          <div className="card-grid wide">
            {stories.map((story) => (
              <article key={story.name} className="timeline-card">
                <p className="eyebrow">{story.role}</p>
                <h3>{story.name}</h3>
                <p className="story-quote" style={{ marginTop: 14 }}>
                  {story.text}
                </p>
                <p className="subtle" style={{ marginTop: 14 }}>
                  {story.takeaway}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
