import React from 'react';
import './Clients.css';

const Clients = () => {
  const logos = [
    { name: 'Charvi Farm', src: '/clients/charvi-farm.jpeg' },
    { name: 'Noor E Chandani', src: '/clients/noor-e-chandani.png' },
  ];

  return (
    <section className="clients-section">
      <div className="container">
        <p className="clients-title">TRUSTED BY OUR AMAZING CLIENTS</p>
        
        <div className="marquee-container">
          <div className="marquee-group">
            {logos.map((logo, index) => (
              <img src={logo.src} alt={logo.name} className="client-logo" key={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
