import React from 'react';

const HowItWorks = () => {
  return (
    <section className="how-it-works">
      <div className="container">
        <div className="section-title">
          <h2>How It Works</h2>
          <p>Manage your grocery inventory in just a few simple steps</p>
        </div>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Scan Your Items</h3>
              <p>Take pictures of your grocery items from all angles. Our AI will analyze the images to identify the product and its expiry date.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Automatic Categorization</h3>
              <p>The system automatically categorizes your items (e.g., dairy, snacks, medicine) and adds them to your digital pantry.</p>
            </div>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Get Smart Alerts</h3>
              <p>Receive notifications before items expire or when you're running low on frequently used products.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;