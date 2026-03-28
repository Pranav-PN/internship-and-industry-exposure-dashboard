import { useState } from "react";
import toast from "react-hot-toast";
import PageWrapper from "../components/PageWrapper";
import SectionHeader from "../components/SectionHeader";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    department: user?.department || "",
    year: user?.year || "",
    bio: user?.bio || "",
    linkedIn: user?.linkedIn || "",
  });

  const saveProfile = async (event) => {
    event.preventDefault();
    try {
      await updateUser(form);
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save profile");
    }
  };

  return (
    <PageWrapper>
      <section className="section">
        <div className="container two-column">
          <div>
            <SectionHeader
              eyebrow="Profile"
              title="Your student identity"
              copy="Keep your details current so your dashboard and community presence stay useful."
            />
            <div className="panel">
              <strong>{user?.name}</strong>
              <div className="subtle">{user?.email}</div>
              <div className="subtle">
                {user?.department || "No department"} · {user?.year || "No year"}
              </div>
            </div>
          </div>
          <form className="panel form-grid" onSubmit={saveProfile}>
            <div className="field">
              <label>Name</label>
              <input
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({ ...current, name: event.target.value }))
                }
              />
            </div>
            <div className="field">
              <label>Department</label>
              <input
                value={form.department}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    department: event.target.value,
                  }))
                }
              />
            </div>
            <div className="field">
              <label>Year</label>
              <input
                value={form.year}
                onChange={(event) =>
                  setForm((current) => ({ ...current, year: event.target.value }))
                }
              />
            </div>
            <div className="field">
              <label>LinkedIn</label>
              <input
                value={form.linkedIn}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    linkedIn: event.target.value,
                  }))
                }
              />
            </div>
            <div className="field">
              <label>Bio</label>
              <textarea
                rows={4}
                value={form.bio}
                onChange={(event) =>
                  setForm((current) => ({ ...current, bio: event.target.value }))
                }
              />
            </div>
            <button className="primary-button">Save profile</button>
          </form>
        </div>
      </section>
    </PageWrapper>
  );
}
