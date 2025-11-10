import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    activeProjects: 0,
    totalEarnings: 0,
    completedProjects: 0
  });

  useEffect(() => {
    // Fetch user stats
    setStats({
      activeProjects: 3,
      totalEarnings: user?.totalEarnings || 0,
      completedProjects: user?.completedProjects || 0
    });
  }, [user]);

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome back, {user?.name}!</h1>
          <p>Here's what's happening with your freelance career today.</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-content">
              <div className="stat-value">{stats.activeProjects}</div>
              <div className="stat-label">Active Projects</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <div className="stat-value">${stats.totalEarnings}</div>
              <div className="stat-label">Total Earnings</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-value">{stats.completedProjects}</div>
              <div className="stat-label">Completed Projects</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-content">
              <div className="stat-value">{user?.rating || 0}</div>
              <div className="stat-label">Rating</div>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-section">
            <h2>Your Skills</h2>
            <div className="skills-display">
              {user?.skills?.map((skill, index) => (
                <span key={index} className="skill-badge">{skill}</span>
              ))}
            </div>
          </div>

          <div className="dashboard-section">
            <h2>Quick Actions</h2>
            <div className="quick-actions">
              <button className="action-btn">Browse Projects</button>
              <button className="action-btn">Update Profile</button>
              <button className="action-btn">View Messages</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
