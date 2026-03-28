import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import api from "../api/api";

export default function TalentProfiles() {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    api.get("/talent").then((response) => {
      setProfiles(response.data.profiles || []);
    }).catch(() => {});
  }, []);

  return (
    <PageWrapper>
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Talent board"
            title="Students can publish a visible application profile"
            copy="This is the section where users can describe themselves for companies: skills, preferred roles, portfolio links, and a compact pitch."
          />
          <div className="cta-row" style={{ marginBottom: 20 }}>
            <Link to="/talent/apply" className="primary-button">Create my profile</Link>
          </div>
          <div className="card-grid wide">
            {profiles.length === 0 ? (
              <div className="panel">No published profiles yet.</div>
            ) : (
              profiles.map((profile) => (
                <article key={profile._id} className="timeline-card">
                  <p className="eyebrow">{profile.preferredRole || "Open to roles"}</p>
                  <h3>{profile.name}</h3>
                  <p className="subtle" style={{ marginTop: 8 }}>
                    {profile.department || "Generalist"} · {profile.location || "Open location"}
                  </p>
                  <p className="lead" style={{ fontSize: "1rem", marginTop: 12 }}>
                    {profile.pitch}
                  </p>
                  <div className="chip-row" style={{ marginTop: 14 }}>
                    {(profile.skills || []).slice(0, 4).map((skill) => <span className="chip" key={skill}>{skill}</span>)}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
