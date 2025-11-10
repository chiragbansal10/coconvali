import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import DiscountVideoSection from '../components/DiscountVideoSection';

const Home = () => {
  return (
    <div>
      <Hero />
      <Services />
      <DiscountVideoSection />
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Quality Service</h3>
            <p>We provide top-notch services to all our clients.</p>
          </div>
          <div className="feature-card">
            <h3>Expert Team</h3>
            <p>Our team consists of experienced professionals.</p>
          </div>
          <div className="feature-card">
            <h3>24/7 Support</h3>
            <p>We're here to help you anytime you need.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;