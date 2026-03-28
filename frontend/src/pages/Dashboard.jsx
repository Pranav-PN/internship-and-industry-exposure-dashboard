import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    api.get("/applications").then((response) => {
      setApplications(response.data.applications || []);
    }).catch(() => {});

    api.get("/reviews").then((response) => {
      setReviews(response.data.reviews || []);
    }).catch(() => {});
  }, []);

  const cards = [
    { label: "Applications", value: applications.length },
    { label: "Interviews", value: applications.filter((item) => item.status === "interviewing").length },
    { label: "Offers", value: applications.filter((item) => ["offered", "accepted"].includes(item.status)).length },
    { label: "Reviews", value: reviews.filter((item) => item.user === user?.id).length },
  ];

  return (
    <PageWrapper>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-panel">
            <p className="eyebrow">Personal dashboard</p>
            <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4.4rem)" }}>
              {user?.name?.split(" ")[0] || "Student"},
              <br />
              your search at a glance.
            </h1>
            <p className="lead" style={{ marginTop: 18 }}>
              Keep an eye on progress, see where you are stuck, and move
              applications forward with less chaos.
            </p>
          </div>
          <div className="card-grid">
            {cards.map((card) => (
              <article key={card.label} className="card">
                <div className="metric">{card.value}</div>
                <div className="subtle">{card.label}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Explore next"
            title="Useful spaces to continue from here"
            copy="Move between your own profile, company research, and program discovery without losing context."
          />
          <div className="card-grid wide" style={{ marginBottom: 28 }}>
            {[
              { to: "/talent/apply", title: "Publish talent profile", desc: "Create a visible card that companies can browse." },
              { to: "/companies", title: "Explore companies", desc: "Open a company and inspect its internship programs." },
              { to: "/programs", title: "Browse programs", desc: "See every internship program in one place." },
            ].map((item) => (
              <Link key={item.to} to={item.to} className="timeline-card card-link">
                <h3>{item.title}</h3>
                <p className="lead" style={{ fontSize: "1rem", marginTop: 12 }}>{item.desc}</p>
              </Link>
            ))}
          </div>

          <SectionHeader
            eyebrow="Recent activity"
            title="Latest applications"
            copy="This list updates from the backend JSON store so your local changes persist."
          />
          <div className="list-stack">
            {applications.length === 0 ? (
              <div className="application-card">No applications yet. Open the tracker and add your first one.</div>
            ) : (
              applications.slice(0, 5).map((application) => (
                <article key={application._id} className="application-card">
                  <strong>{application.company}</strong>
                  <div className="subtle">
                    {application.role} · {application.status}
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
