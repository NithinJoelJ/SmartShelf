import React from 'react';
import { FaExclamation, FaTimes, FaPills } from 'react-icons/fa';

const Alerts = () => {
  return (
    <section className="alerts" id="alerts">
      <div className="container">
        <div className="section-title">
          <h2>Your Alerts</h2>
          <p>Important notifications about your inventory</p>
        </div>
        <div className="alert-card">
          <div className="alert-icon warning">
            <FaExclamation />
          </div>
          <div className="alert-content">
            <h4>Organic Milk expiring soon</h4>
            <p>Your Organic Milk will expire in 2 days. Consider consuming it soon or freezing it.</p>
          </div>
          <div className="alert-actions">
            <button className="alert-btn outline">Remind Later</button>
            <button className="alert-btn primary">Add to Shopping List</button>
          </div>
        </div>
        <div className="alert-card">
          <div className="alert-icon danger">
            <FaTimes />
          </div>
          <div className="alert-content">
            <h4>Greek Yogurt expired</h4>
            <p>Your Greek Yogurt expired 3 days ago. Please dispose of it properly.</p>
          </div>
          <div className="alert-actions">
            <button className="alert-btn outline">Ignore</button>
            <button className="alert-btn primary">Remove from Inventory</button>
          </div>
        </div>
        <div className="alert-card">
          <div className="alert-icon warning">
            <FaPills />
          </div>
          <div className="alert-content">
            <h4>Vitamin C running low</h4>
            <p>You have only 5 Vitamin C tablets left. Based on your usage, you'll run out in 5 days.</p>
          </div>
          <div className="alert-actions">
            <button className="alert-btn outline">Remind Tomorrow</button>
            <button className="alert-btn primary">Order Now</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Alerts;