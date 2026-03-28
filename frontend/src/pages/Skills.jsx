import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import DepthBars from "../components/DepthBars";
import { skillsData } from "../data/siteData";

export default function Skills() {
  return (
    <PageWrapper>
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Growth arcs"
            title="Skills shown as progression stories"
            copy="Rather than bars, these are growth lanes showing how students often evolve across an internship."
          />
          <div className="panel" style={{ marginBottom: 24 }}>
            <DepthBars
              items={skillsData.map((item, index) => ({
                label: item.skill.split(" ")[0],
                value: 58 + index * 8,
                detail: `${item.before} to ${item.after}`,
              }))}
            />
          </div>
          <div className="card-grid wide">
            {skillsData.map((item) => (
              <article key={item.skill} className="timeline-card">
                <p className="eyebrow">{item.skill}</p>
                <h3>{item.before}</h3>
                <p className="subtle" style={{ marginTop: 6 }}>to {item.after}</p>
                <div className="step-lane" style={{ marginTop: 18 }}>
                  {item.progression.map((step) => (
                    <div key={step} className="step-chip">{step}</div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
