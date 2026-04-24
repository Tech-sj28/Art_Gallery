// components/Hero.js
import React from 'react';

const Hero = () => {
  return (
    <section className="hero-section text-white text-center d-flex align-items-center">
      <div className="container">
        <h1 className="display-3 fw-bold">Discover Beautiful Art</h1>
        <p className="lead mb-4">Curated masterpieces from renowned artists around the world</p>
        <button className="btn btn-primary btn-lg">Explore Gallery</button>
      </div>
    </section>
  );
};

export default Hero;