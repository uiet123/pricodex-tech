import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import './Reviews.css';

const reviewsData = [
  {
    id: 1,
    name: "Noor E Chandani",
    role: "Premium Candle Brand",
    content: "PricodeX ne humare scented candles ke liye ekdam aesthetic aur premium website banayi hai. Design bilkul humari brand vibe se match karta hai. WhatsApp integration ki wajah se ab direct bulk orders aana kaafi easy ho gaya hai. Great work team!",
    avatar: "NC",
    rating: 5,
    link: "https://noor-e-chandani.info/"
  },
  {
    id: 2,
    name: "Charvi Farm",
    role: "Organic Dairy Products",
    content: "Dairy farm ke daily orders aur fresh milk delivery manage karna pehle bahut mushkil tha. Par inki banayi website se process ekdam smooth ho gaya hai. Clients ko product catalogue bahut pasand aata hai. Highly recommended!",
    avatar: "CF",
    rating: 5,
    link: "https://charvifarm.com/"
  }
];

const Reviews = () => {
  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <motion.div 
          className="section-header text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', margin: '0 auto 50px' }}
        >
          <h2 className="section-title">Client <span className="gradient-text">Reviews</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>See what our clients have to say about our work.</p>
        </motion.div>

        <div className="reviews-grid">
          {reviewsData.map((review, index) => (
            <motion.div 
              key={review.id}
              className="review-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Quote className="quote-icon" size={40} />
              
              <div className="rating">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} className="star-icon" fill="currentColor" />
                ))}
              </div>
              
              <p className="review-content">"{review.content}"</p>
              
              <div className="reviewer-info">
                <div className="reviewer-avatar">
                  {review.avatar}
                </div>
                <div className="reviewer-details">
                  <h4>{review.name}</h4>
                  <p>{review.role}</p>
                </div>
              </div>
              
              {review.link && (
                <div style={{ marginTop: '20px' }}>
                  <a 
                    href={review.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-outline" 
                    style={{ display: 'inline-block', padding: '8px 16px', fontSize: '0.9rem', width: 'auto' }}
                  >
                    View Project
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
