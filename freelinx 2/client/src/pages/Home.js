import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Connect <span className="gradient-text">Freelancers</span> with Amazing Opportunities
            </h1>
            <p className="hero-subtitle">
              Join thousands of talented students and young professionals building their careers through Freelinx. 
              Showcase your skills, connect with clients, and grow your freelance business.
            </p>
            <div className="hero-buttons">
              <Link to="/register">
                <button className="btn btn-secondary">Start Your Journey</button>
              </Link>
              <Link to="/projects">
                <button className="btn btn-primary">Browse Projects</button>
              </Link>
            </div>
          </div>
          
          <div className="hero-stats">
            <div className="stat-card">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Active Freelancers</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5K+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">$500K+</div>
              <div className="stat-label">Total Earnings</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">98%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Everything You Need to <span className="gradient-text">Succeed</span></h2>
          <p className="section-subtitle">
            From portfolio creation to secure payments, we've got you covered with tools designed for modern freelancers.
          </p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📁</div>
              <h3>Smart Portfolio Builder</h3>
              <p>Create stunning portfolios that showcase your projects, skills, and achievements professionally.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI-Powered Matching</h3>
              <p>Get matched with relevant opportunities based on your skills, experience, and preferences.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Secure Communication</h3>
              <p>Chat with clients, share files, and manage projects all in one secure platform.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Secure Payments</h3>
              <p>Protected payment processing with milestone-based releases and automated invoicing.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Smart Analytics</h3>
              <p>Monitor your growth with detailed analytics and beautiful visualizations.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Skill Assessment</h3>
              <p>Take interactive skill tests and earn certifications to showcase your expertise.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Ready to Transform Your Freelance Career?</h2>
          <p>Join thousands of talented professionals building their careers through Freelinx.</p>
          <Link to="/register">
            <button className="btn btn-secondary">Create Free Account</button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
