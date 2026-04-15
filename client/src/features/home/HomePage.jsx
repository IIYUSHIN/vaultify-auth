import { Link } from "react-router-dom";

export const HomePage = () => {
  return (
    <>
      <section className="hero">
        <p className="kicker">Secure Authentication</p>
        <h1>Identity, simplified and secured.</h1>
        <p>
          Vaultify provides seamless JWT-based authentication with protected routing.
          Register, sign in, and access your secure dashboard in seconds.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn primary">
            Get Started
          </Link>
          <Link to="/dashboard" className="btn secondary">
            Open Dashboard
          </Link>
        </div>
      </section>

      <div className="features">
        <div className="feature-card">
          <span className="feature-icon">🔐</span>
          <h3>JWT Tokens</h3>
          <p>Industry-standard JSON Web Tokens for stateless authentication.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🛡️</span>
          <h3>Protected Routes</h3>
          <p>Client-side route guards with automatic redirect to login.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">⚡</span>
          <h3>Instant Access</h3>
          <p>Fast API responses with Express and in-memory data store.</p>
        </div>
      </div>
    </>
  );
};
