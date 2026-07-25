import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Info } from 'lucide-react';
import './Pricing.css';

const pricingPlans = [
  {
    name: 'Basic Plan',
    price: '₹1,999',
    subtitle: '(One-Time Payment)',
    description: 'Great for small businesses that need a professional online presence.',
    features: [
      'Single-Page Mobile Responsive Website',
      'Modern Design & Free Setup',
      'Contact Form & WhatsApp Chat',
      'Social Media & Google Maps Integration',
      'Basic Google Search Visibility (SEO)',
    ],
    notIncluded: [
      'Domain & Hosting',
      'Multiple Pages',
      'Analytics & Priority Support',
    ],
    popular: false,
  },
  {
    name: 'Standard Plan',
    price: '₹5,999',
    subtitle: '(One-Time Payment)',
    description: 'Best value for growing businesses. Everything in Basic, plus more.',
    features: [
      'Up to 5 Pages (Home, About, etc.)',
      'Product Showcase & Image Gallery',
      'Customer Reviews & Enquiry Forms',
      'Smooth Animations & Fast Loading',
      '1 Year Free Domain Name (.com / .in)',
      '1 Year Free Hosting',
      '6 Months Free Minor Updates & Support',
    ],
    notIncluded: [
      'Unlimited Pages',
      'Blog & Email Newsletter',
      'Google Analytics',
    ],
    note: 'After 1 year: Domain & Hosting renewal charges will apply.',
    popular: true,
  },
  {
    name: 'Professional Plan',
    price: '₹9,999',
    subtitle: '(One-Time Payment)',
    description: 'For serious businesses. Everything in Standard, plus premium features.',
    features: [
      'Unlimited Pages',
      'Premium Custom Design & Animations',
      'Blog Section & Instagram Feed',
      'Newsletter & Google Analytics setup',
      'Advanced SEO Optimization',
      '1 Year Domain & Premium Hosting',
      '6 Months Updates & Priority Support',
    ],
    notIncluded: [
      'Admin Panel / Dashboard',
      'Online Store & Payments',
      'Customer Logins & Order Tracking',
    ],
    note: 'After 1 year: Domain & Hosting renewal charges will apply.',
    popular: false,
  },
  {
    name: 'Enterprise Plan',
    price: '₹14,999',
    subtitle: '(One-Time Payment)',
    description: 'A complete custom-built web app for your business. Everything included.',
    features: [
      'Everything in Professional Plan',
      'Custom Admin Panel & Dashboard',
      'Full Online Store (Cart & Payments)',
      'Product & Order Management',
      'Customer Logins & Account Tracking',
      'Automated Email Notifications',
      'Data Backup & Advanced Security',
    ],
    notIncluded: [],
    note: 'Monthly Hosting & Maintenance: ₹999/month (Includes Support + Backups)',
    popular: false,
    highlight: true
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Transparent Pricing
        </motion.h2>
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Choose the perfect plan to accelerate your business growth. No hidden fees.
        </motion.p>

        <div className="pricing-grid">
          {pricingPlans.map((plan, index) => (
            <motion.div 
              key={index} 
              className={`pricing-card glass-panel ${plan.popular ? 'popular' : ''} ${plan.highlight ? 'highlight' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              {plan.highlight && <div className="highlight-badge">Ultimate Power</div>}
              
              <div className="pricing-header">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="currency"></span>{plan.price}
                </div>
                <div className="plan-subtitle">{plan.subtitle}</div>
                <p className="plan-desc">{plan.description}</p>
              </div>

              <div className="pricing-body">
                <ul className="feature-list">
                  {plan.features.map((feature, i) => (
                    <li key={i}>
                      <Check className="check-icon" size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {plan.notIncluded && plan.notIncluded.length > 0 && plan.notIncluded.map((feature, i) => (
                    <li key={`not-${i}`} className="not-included">
                      <X className="cross-icon" size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {plan.note && (
                <div className="plan-note">
                  <Info size={14} />
                  <span>{plan.note}</span>
                </div>
              )}

              <div className="pricing-footer">
                <a 
                  href={`https://wa.me/917973270451?text=${encodeURIComponent(`Hi PricodeX Technologies! I am interested in the ${plan.name} (${plan.price}) for my business. Can we discuss the details?`)}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={plan.popular || plan.highlight ? 'btn-primary' : 'btn-secondary'} 
                  style={{width: '100%'}}
                >
                  Choose {plan.name.split(' ')[0]}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
