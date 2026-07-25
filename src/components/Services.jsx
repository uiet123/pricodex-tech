import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, ShoppingBag, LayoutTemplate, Smartphone, Gauge, Search } from 'lucide-react';
import './Services.css';

const services = [
  {
    title: 'Custom Websites',
    description: 'Bespoke web development tailored to your brand identity. We build scalable, secure, and stunning websites.',
    icon: <Monitor size={36} strokeWidth={1.5} />,
  },
  {
    title: 'E-Commerce Solutions',
    description: 'Robust online stores with seamless checkout and inventory management to convert visitors.',
    icon: <ShoppingBag size={36} strokeWidth={1.5} />,
  },
  {
    title: 'Landing Pages',
    description: 'Optimized single pages designed specifically to capture leads, drive sales, and maximize ROI.',
    icon: <LayoutTemplate size={36} strokeWidth={1.5} />,
  },
  {
    title: 'Mobile Responsive',
    description: 'Flawless experiences across all devices, from smartphones to desktop displays.',
    icon: <Smartphone size={36} strokeWidth={1.5} />,
  },
  {
    title: 'Speed Optimization',
    description: 'Lightning-fast load times to improve user experience and reduce bounce rates.',
    icon: <Gauge size={36} strokeWidth={1.5} />,
  },
  {
    title: 'SEO Friendly',
    description: 'Built with technical SEO best practices to help you rank higher on search engines.',
    icon: <Search size={36} strokeWidth={1.5} />,
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: { type: 'spring', stiffness: 100, damping: 12, duration: 0.6 }
  }
};

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <motion.div 
          className="services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-subtitle">
            We provide end-to-end digital solutions to establish your online presence and accelerate business growth.
          </p>
        </motion.div>

        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="service-card"
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
            >
              <div className="card-glass-bg"></div>
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
