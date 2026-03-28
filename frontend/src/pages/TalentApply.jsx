import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import api from "../api/api";

const emptyForm = {
  preferredRole: "",
  location: "",
  portfolio: "",
  pitch: "",
  skills: "",
};

export default function TalentApply() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/talent/mine").then((response) => {
      const profile = response.data.profile;
      if (profile) {
        setForm({
          preferredRole: profile.preferredRole || "",
          location: profile.location || "",
          portfolio: profile.portfolio || "",
          pitch: profile.pitch || "",
          skills: (profile.skills || []).join(", "),
        });
      }
    }).catch(() => {});
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await api.post("/talent", {
        ...form,
        skills: form.skills.split(",").map((item) => item.trim()).filter(Boolean),
      });
      toast.success("Talent profile saved");
    } catch {
      toast.error("Could not save profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageWrapper>
      <section className="section">
        <div className="container two-column">
          <div>
            <SectionHeader
              eyebrow="Talent application"
              title="Create a profile companies can browse"
              copy="Think of this as your public talent card inside the site: what you want, what you can do, and why a team should notice you."
            />
          </div>
          <form className="panel form-grid" onSubmit={handleSubmit}>
            <div className="field">
              <label>Preferred role</label>
              <input value={form.preferredRole} onChange={(event) => setForm((current) => ({ ...current, preferredRole: event.target.value }))} />
            </div>
            <div className="field">
              <label>Location</label>
              <input value={form.location} onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))} />
            </div>
            <div className="field">
              <label>Portfolio or LinkedIn</label>
              <input value={form.portfolio} onChange={(event) => setForm((current) => ({ ...current, portfolio: event.target.value }))} />
            </div>
            <div className="field">
              <label>Skills comma separated</label>
              <input value={form.skills} onChange={(event) => setForm((current) => ({ ...current, skills: event.target.value }))} />
            </div>
            <div className="field">
              <label>Your pitch</label>
              <textarea rows={5} value={form.pitch} onChange={(event) => setForm((current) => ({ ...current, pitch: event.target.value }))} />
            </div>
            <button className="primary-button">{loading ? "Saving..." : "Publish profile"}</button>
          </form>
        </div>
      </section>
    </PageWrapper>
  );
}
