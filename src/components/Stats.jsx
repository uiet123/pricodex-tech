import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Users, Star, Award } from 'lucide-react';
import './Stats.css';

const StatCounter = ({ end, label, suffix = '', icon }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      // Depending on how large the number is, calculate a suitable increment
      const duration = 2000; // 2 seconds
      const incrementTime = 30; // ms
      const totalSteps = duration / incrementTime;
      const stepValue = end / totalSteps;

      const timer = setInterval(() => {
        start += stepValue;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <motion.div 
      className="stat-card" 
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.9 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } }
      }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
    >
      <div className="card-glass-bg"></div>
      <div className="stat-content">
        <div className="stat-icon-wrapper">{icon}</div>
        <h3 className="stat-number">
          {count}
          <span className="stat-suffix">{suffix}</span>
        </h3>
        <p className="stat-label">{label}</p>
      </div>
    </motion.div>
  );
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const Stats = () => {
  return (
    <section className="stats-section">
      <div className="container">
        <motion.div 
          className="stats-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <StatCounter 
            end={4} 
            suffix="+" 
            label="Projects Delivered" 
            icon={<Briefcase size={32} strokeWidth={1.5} />} 
          />
          <StatCounter 
            end={4} 
            suffix="+" 
            label="Happy Clients" 
            icon={<Users size={32} strokeWidth={1.5} />} 
          />
          <StatCounter 
            end={100} 
            suffix="%" 
            label="Client Satisfaction" 
            icon={<Star size={32} strokeWidth={1.5} />} 
          />
          <StatCounter 
            end={1} 
            suffix="+" 
            label="Years Experience" 
            icon={<Award size={32} strokeWidth={1.5} />} 
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
