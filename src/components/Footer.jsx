import React from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <img src="/pri_logo.png" alt="PricodeX Technologies Logo" className="footer-logo-image" />
            </a>
            <p className="footer-bio">
              Websites | E-commerce | Landing page.<br/>
              Helping businesses grow online 🚀
            </p>
            <div className="social-links">
              <a href="https://www.instagram.com/pricodex.tech" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://wa.me/917973270451?text=Hi%20PricodeX%20Technologies!%20I%20am%20interested%20in%20getting%20a%20website%20for%20my%20business.%20Can%20we%20discuss%20the%20details%3F" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="WhatsApp">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4 className="footer-title">Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-title">Contact Us</h4>
            <ul>
              <li>
                <Mail size={16} className="contact-icon" />
                <a href="mailto:pricodex.tech@gmail.com">pricodex.tech@gmail.com</a>
              </li>
              <li>
                <MessageCircle size={16} className="contact-icon" />
                <a href="https://wa.me/917973270451?text=Hi%20PricodeX%20Technologies!%20I%20am%20interested%20in%20getting%20a%20website%20for%20my%20business.%20Can%20we%20discuss%20the%20details%3F" target="_blank" rel="noopener noreferrer">+91 79732 70451</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} PricodeX Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
