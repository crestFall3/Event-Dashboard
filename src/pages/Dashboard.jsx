import React, { useState, useEffect } from "react";
import { dashboardStats, recentActivities } from "../data/mockData";
import Card from "../components/Cards";
import "./dashboard.css"

export default function Dashboard() {
  const userProfile = JSON.parse(localStorage.getItem('userProfile')) || { name: 'User' };
  const [stats, setStats] = useState()
  const [activity, setActivity] = useState()
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // simulate API call
    setTimeout(() => {
      try {
        setActivity(recentActivities);
      } catch (err) {
        setError("Failed to load events: " + err.message);
      } finally {
        setLoading(false);
      }
    }, 800);
  }, []);

  useEffect(() => {
    // simulate API call
    setTimeout(() => {
      try {
        setStats(dashboardStats);
      } catch (err) {
        setError("Failed to load events: " + err.message);
      } finally {
        setLoading(false);
      }
    }, 800);
  }, []);

  if (loading) return <p className="text-muted">Loading events…</p>;
  if (error) return <p style={{ color: "var(--danger)" }}>{error}</p>;


  return (
    <div>
      <div className="dashboard-welcome">
        <h1>Welcome back, {userProfile.name}!</h1>
        <p className="welcome-subtitle">Here's an overview of your events</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <Card key={index} className="stat-card">
            <p className="stat-label">{stat.label}</p>
            <h3 className="stat-value">{stat.value}</h3>
          </Card>
        ))}
      </div>

      <div className="activity-section">
        <h2>Recent Activity</h2>
        <Card>
          <ul>
            {activity.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
