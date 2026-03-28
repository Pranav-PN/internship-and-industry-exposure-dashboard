import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import api from "../api/api";

const emptyForm = {
  company: "",
  role: "",
  sector: "",
  type: "Paid",
  status: "wishlist",
  priority: "medium",
};

export default function ApplicationTracker() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);

  const loadApplications = async () => {
    try {
      const { data } = await api.get("/applications");
      setApplications(data.applications || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load applications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const { data } = await api.post("/applications", form);
      setApplications((current) => [data.application, ...current]);
      setForm(emptyForm);
      toast.success("Application added");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not add application");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.put(`/applications/${id}`, { status });
      setApplications((current) =>
        current.map((item) => (item._id === id ? data.application : item))
      );
    } catch {
      toast.error("Could not update status");
    }
  };

  return (
    <PageWrapper>
      <section className="section">
        <div className="container two-column">
          <div>
            <SectionHeader
              eyebrow="Tracker"
              title="Capture every application in one place"
              copy="Add a company, update the stage, and keep your search visible."
            />
            <form className="panel form-grid" onSubmit={handleSubmit}>
              <div className="field">
                <label>Company</label>
                <input
                  value={form.company}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, company: event.target.value }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label>Role</label>
                <input
                  value={form.role}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, role: event.target.value }))
                  }
                  required
                />
              </div>
              <div className="field">
                <label>Sector</label>
                <input
                  value={form.sector}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, sector: event.target.value }))
                  }
                />
              </div>
              <div className="field">
                <label>Type</label>
                <select
                  value={form.type}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, type: event.target.value }))
                  }
                >
                  <option>Paid</option>
                  <option>Unpaid</option>
                </select>
              </div>
              <button className="primary-button">Add application</button>
            </form>
          </div>

          <div>
            <SectionHeader
              eyebrow="Live list"
              title="Your current pipeline"
            />
            <div className="list-stack">
              {loading ? (
                <div className="application-card">Loading applications...</div>
              ) : applications.length === 0 ? (
                <div className="application-card">No applications yet.</div>
              ) : (
                applications.map((application) => (
                  <article key={application._id} className="application-card">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 12,
                        flexWrap: "wrap",
                      }}
                    >
                      <div>
                        <strong>{application.company}</strong>
                        <div className="subtle">
                          {application.role}
                          {application.sector ? ` · ${application.sector}` : ""}
                        </div>
                      </div>
                      <select
                        value={application.status}
                        onChange={(event) =>
                          updateStatus(application._id, event.target.value)
                        }
                      >
                        <option value="wishlist">wishlist</option>
                        <option value="applied">applied</option>
                        <option value="interviewing">interviewing</option>
                        <option value="offered">offered</option>
                        <option value="accepted">accepted</option>
                        <option value="rejected">rejected</option>
                      </select>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
