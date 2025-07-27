import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Smart Grocery Management with AI</h1>
            <p>Never waste food again with our AI-powered inventory system that automatically tracks expiry dates and alerts you before items go bad.</p>
            <div className="hero-buttons">
              <a href="#" className="btn btn-primary">Get Started</a>
              <a href="#" className="btn btn-outline">How It Works</a>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1589927986089-35812388d1f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Grocery Management App" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;