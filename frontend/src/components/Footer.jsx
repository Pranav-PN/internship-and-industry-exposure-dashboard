import { Link } from "react-router-dom";

const footerLinks = [
  ["/", "Overview"],
  ["/reviews", "Reviews"],
  ["/companies", "Companies"],
  ["/programs", "Programs"],
  ["/talent", "Talent"],
  ["/stories", "Stories"],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">Student intelligence</p>
          <h3>InternInsight</h3>
          <p className="muted">
            Explore internship trends, share reviews, and organize applications
            without needing a database setup on day one.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          {footerLinks.map(([path, label]) => (
            <Link key={path} to={path} className="footer-link">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
