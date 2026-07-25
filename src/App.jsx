import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Clients from './components/Clients';
import Reviews from './components/Reviews';
import TechStack from './components/TechStack';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <TechStack />
        <Clients />
        <Reviews />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
