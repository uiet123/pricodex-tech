import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      {/* Background elements for premium feel */}
      <div className="hero-glow glow-1"></div>
      <div className="hero-glow glow-2"></div>

      <div className="container hero-container">

        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We Build <span className="text-gradient">Websites</span> that <br className="hidden-mobile" />
          Deliver <span className="text-primary">Results.</span>
        </motion.h1>

        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Powerful business sites to e-commerce platforms — we create 
          experiences that convert visitors into customers and grow your brand online.
        </motion.p>

        <motion.div 
          className="hero-cta-group"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href="#pricing" className="btn-primary btn-large">
            View Pricing <ArrowRight size={20} />
          </a>
          <a href="#contact" className="btn-secondary btn-large">
            Free Consultation
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
