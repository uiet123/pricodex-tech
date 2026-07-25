import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import StackIcon from 'tech-stack-icons';
import './TechStack.css';

const techIcons = [
  'react', 'vue', 'html5', 'css3', 'tailwindcss',
  'nodejs', 'python', 'django', 'java',
  'mongodb', 'postgresql', 'mysql', 'redis', 'firebase',
  'aws', 'docker', 'kubernetes', 'figma'
];

const TechStack = () => {
  // Memoize the random values so they don't change on re-render
  const floatingConfigs = useMemo(() => {
    return techIcons.map(() => ({
      x1: (Math.random() - 0.5) * 50,
      y1: (Math.random() - 0.5) * 50,
      x2: (Math.random() - 0.5) * 50,
      y2: (Math.random() - 0.5) * 50,
      duration: 6 + Math.random() * 4,
      delay: Math.random() * -5
    }));
  }, []);

  return (
    <section className="tech-stack-section" id="tech-stack">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Our <span className="text-primary">Tech Stack</span></h2>
          <p className="section-subtitle">We use cutting-edge technologies to build scalable and high-performance digital solutions.</p>
        </div>

        <div className="tech-icons-container">
          {techIcons.map((tech, index) => {
            const config = floatingConfigs[index];
            return (
              <motion.div 
                className="tech-icon-wrapper" 
                key={tech}
                animate={{
                  x: [0, config.x1, config.x2, 0],
                  y: [0, config.y1, config.y2, 0],
                }}
                transition={{
                  duration: config.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: config.delay
                }}
                whileHover={{ scale: 1.3, filter: 'drop-shadow(0 5px 15px rgba(0, 162, 255, 0.5))' }}
              >
                <StackIcon name={tech} className="stack-icon" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
