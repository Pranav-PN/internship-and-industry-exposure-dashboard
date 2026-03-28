import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("You are in");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <aside className="auth-visual">
        <div>
          <p className="eyebrow" style={{ color: "rgba(255,255,255,0.75)" }}>
            Frictionless demo login
          </p>
          <h1 style={{ color: "white", fontSize: "clamp(3rem, 6vw, 5rem)" }}>
            Type anything.
            <br />
            Enter anyway.
          </h1>
          <p className="lead" style={{ color: "rgba(255,255,255,0.82)" }}>
            This page is intentionally a gimmick: whatever email and password
            you enter will let you in. If the email is new, the backend creates
            a local user and stores it in a project JSON file.
          </p>
        </div>
      </aside>

      <section style={{ display: "grid", placeItems: "center", padding: "32px" }}>
        <div className="auth-card">
          <p className="eyebrow">No strict auth needed</p>
          <h2 style={{ marginBottom: 10 }}>Demo login</h2>
          <p className="muted" style={{ marginBottom: 24 }}>
            Enter any email and any password. Your posts and comments will still
            be saved locally. Want a named account instead? <Link to="/register">Register here</Link>.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="field">
              <label>Email or nickname-style email</label>
              <input
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm((current) => ({ ...current, email: event.target.value }))
                }
                placeholder="pranav@example.com"
                required
              />
            </div>
            <div className="field">
              <label>Anything as password</label>
              <input
                type="text"
                value={form.password}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    password: event.target.value,
                  }))
                }
                placeholder="literally anything"
              />
            </div>
            <button className="primary-button" disabled={loading}>
              {loading ? "Opening..." : "Enter site"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
