import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    year: "",
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success("Account created");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <aside className="auth-visual">
        <div>
          <p className="eyebrow" style={{ color: "rgba(255,255,255,0.75)" }}>
            Build clarity
          </p>
          <h1 style={{ color: "white", fontSize: "clamp(3rem, 6vw, 5rem)" }}>
            Create your
            <br />
            student dashboard.
          </h1>
          <p className="lead" style={{ color: "rgba(255,255,255,0.82)" }}>
            Sign up, track applications, and leave reviews. If MongoDB is not
            installed, the backend will use temporary in-memory data.
          </p>
        </div>
      </aside>

      <section style={{ display: "grid", placeItems: "center", padding: "32px" }}>
        <div className="auth-card">
          <p className="eyebrow">Get started</p>
          <h2 style={{ marginBottom: 10 }}>Create your account</h2>
          <p className="muted" style={{ marginBottom: 24 }}>
            Already registered? <Link to="/login">Sign in</Link>
          </p>

          <form className="form-grid" onSubmit={handleSubmit}>
            <div className="field">
              <label>Name</label>
              <input
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({ ...current, name: event.target.value }))
                }
                required
              />
            </div>
            <div className="field">
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm((current) => ({ ...current, email: event.target.value }))
                }
                required
              />
            </div>
            <div className="field">
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    password: event.target.value,
                  }))
                }
                minLength={6}
                required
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
                placeholder="Computer Science"
              />
            </div>
            <div className="field">
              <label>Year</label>
              <input
                value={form.year}
                onChange={(event) =>
                  setForm((current) => ({ ...current, year: event.target.value }))
                }
                placeholder="3rd Year"
              />
            </div>
            <button className="primary-button" disabled={loading}>
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
