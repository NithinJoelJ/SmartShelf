import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h4>FreshTrack</h4>
            <p>AI-powered grocery inventory management that helps reduce food waste and save money.</p>
            <div className="social-links">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedinIn /></a>
            </div>
          </div>
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#inventory">Inventory</a></li>
              <li><a href="#alerts">Alerts</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Support</h4>
            <ul className="footer-links">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Newsletter</h4>
            <p>Subscribe to get tips on reducing food waste and managing your groceries efficiently.</p>
            <div className="form-group">
              <input type="email" className="form-control" placeholder="Your email" />
              <button className="btn btn-primary" style={{ marginTop: '10px', width: '100%' }}>Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 FreshTrack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;