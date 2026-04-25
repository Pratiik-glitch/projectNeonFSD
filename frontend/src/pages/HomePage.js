import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  return (
    <div className="home-wrapper page-wrapper">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-badge">SRM Institute of Science and Technology</div>
          <h1 className="hero-title">
            NEON<br/><span className="text-glow">PROJECT</span>
          </h1>
          <p className="hero-subtitle">
            Next-generation student team management portal. Built with React, Node, and pure neon energy for 21CSS301T.
          </p>
          <div className="hero-actions">
            <Link to="/add" className="btn btn-primary">
              Initialize Member
              <span className="btn-icon">→</span>
            </Link>
            <Link to="/view" className="btn btn-ghost">
              Access Database
            </Link>
          </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="home-bento">
        <div className="bento-card bento-large card">
          <div className="bento-content">
            <h3>Seamless Onboarding</h3>
            <p>Deploy new team members instantly with our streamlined data entry protocols.</p>
          </div>
          <div className="bento-graphic">
            <div className="neon-orb"></div>
          </div>
        </div>
        
        <div className="bento-col">
          <div className="bento-card card">
            <div className="bento-icon">✦</div>
            <h3>Central Database</h3>
            <p>Access the unified directory of all operational agents.</p>
          </div>
          <div className="bento-card card">
            <div className="bento-icon">⚡</div>
            <h3>High Performance</h3>
            <p>Optimized stack running on Node.js & React.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
