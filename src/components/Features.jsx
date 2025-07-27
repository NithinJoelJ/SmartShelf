import React from 'react';
import { FaRobot, FaCamera, FaBell } from 'react-icons/fa';

const Features = () => {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-title">
          <h2>AI-Powered Features</h2>
          <p>Our advanced computer vision and machine learning algorithms make grocery management effortless</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon ai">
              <FaRobot />
            </div>
            <h3>Automatic Expiry Detection</h3>
            <p>Simply scan your grocery items and our AI will automatically detect and record the expiry dates, saving you manual entry time.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon vision">
              <FaCamera />
            </div>
            <h3>Product Recognition</h3>
            <p>Our computer vision identifies products and categorizes them (snacks, medicine, etc.) just by scanning the packaging.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon alert">
              <FaBell />
            </div>
            <h3>Smart Alerts</h3>
            <p>Get timely notifications before items expire or when you're running low on regularly used products like medications.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;