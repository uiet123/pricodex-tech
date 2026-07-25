import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    query: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, query } = formData;
    
    // Construct mailto link
    const subject = encodeURIComponent(`Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\n\nQuery:\n${query}`);
    
    window.location.href = `mailto:pricodex.tech@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-glow-1"></div>
      <div className="contact-glow-2"></div>
      
      <div className="container">
        <div className="contact-grid">
          
          {/* Left Column: Info */}
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="section-title text-left">
              Let's Build Something <span className="gradient-text">Amazing</span>
            </h2>
            <p className="contact-subtitle">
              Ready to take your business online? Drop your query and we will get back to you with the best solutions.
            </p>
            
            <div className="contact-methods">
              <a href="mailto:pricodex.tech@gmail.com" className="contact-method-card glass-panel">
                <div className="method-icon-wrapper">
                  <Mail className="method-icon" />
                </div>
                <div className="method-details">
                  <h4>Email Us</h4>
                  <p>pricodex.tech@gmail.com</p>
                </div>
                <ArrowRight size={18} className="method-arrow" />
              </a>

              <a href="https://wa.me/917973270451?text=Hi%20PricodeX%20Technologies!%20I%20am%20interested%20in%20getting%20a%20website%20for%20my%20business." target="_blank" rel="noopener noreferrer" className="contact-method-card glass-panel">
                <div className="method-icon-wrapper whatsapp">
                  <MessageCircle className="method-icon" />
                </div>
                <div className="method-details">
                  <h4>WhatsApp Chat</h4>
                  <p>+91 79732 70451</p>
                </div>
                <ArrowRight size={18} className="method-arrow" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div 
            className="contact-form-wrapper glass-panel premium-glass"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="form-header">
              <h3>Send a Message</h3>
              <p>We usually reply within a few hours.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group modern-input">
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  placeholder=" " 
                  required 
                />
                <label htmlFor="name">Full Name</label>
                <div className="input-border"></div>
              </div>
              
              <div className="form-group modern-input">
                <textarea 
                  id="query" 
                  name="query" 
                  value={formData.query} 
                  onChange={handleChange} 
                  placeholder=" " 
                  rows="4"
                  required 
                ></textarea>
                <label htmlFor="query">Tell us about your project...</label>
                <div className="input-border"></div>
              </div>

              <button type="submit" className="btn-primary submit-btn premium-btn">
                <span>Send via Email</span>
                <Send size={18} />
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
