import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import DepthBars from "../components/DepthBars";
import { participationData } from "../data/siteData";

export default function Participation() {
  return (
    <PageWrapper>
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Department momentum"
            title="Participation shown as energy lanes"
            copy="Instead of a plain graph, this page reads like a set of live lanes showing where attention, readiness, and peer culture are strongest."
          />
          <div className="panel">
            <DepthBars
              items={participationData.map((item) => ({
                label: item.department,
                value: item.rate,
                detail: item.vibe,
              }))}
            />
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
