import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import { longformStories, stories } from "../data/siteData";

export default function Stories() {
  return (
    <PageWrapper>
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Storybook"
            title="Student stories, given room to breathe"
            copy="This page leans into warmth and reflection so the website feels more human than analytic."
          />
          <div className="card-grid wide">
            {stories.map((story) => (
              <article key={story.name} className="timeline-card">
                <p className="eyebrow">{story.role}</p>
                <h3>{story.name}</h3>
                <p className="story-quote" style={{ marginTop: 16 }}>{story.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container card-grid wide">
          {longformStories.map((story) => (
            <article key={story.title} className="signal-card">
              <p className="eyebrow">{story.person}</p>
              <h3>{story.title}</h3>
              <p className="lead" style={{ fontSize: "1rem", marginTop: 14 }}>
                {story.summary}
              </p>
            </article>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
