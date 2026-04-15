import { useEffect, useState } from "react";
import { api } from "../../lib/api";

export const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [me, setMe] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const { data } = await api.get("/users/me");
        setMe(data.user);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, []);

  const getInitial = (name) => {
    return name ? name.charAt(0).toUpperCase() : "?";
  };

  return (
    <section className="card">
      {loading ? (
        <p className="loading-text">Loading your profile…</p>
      ) : null}

      {!loading && error ? <p className="error">{error}</p> : null}

      {!loading && me ? (
        <>
          <div className="dashboard-header">
            <div className="dashboard-avatar">{getInitial(me.name)}</div>
            <div className="dashboard-title">
              <h2>{me.name}</h2>
              <p className="dashboard-subtitle">Authenticated user</p>
            </div>
          </div>
          <div className="profile-grid">
            <div className="profile-row">
              <span className="profile-label">ID</span>
              <span className="profile-value">{me.id}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Name</span>
              <span className="profile-value">{me.name}</span>
            </div>
            <div className="profile-row">
              <span className="profile-label">Email</span>
              <span className="profile-value">{me.email}</span>
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
};
