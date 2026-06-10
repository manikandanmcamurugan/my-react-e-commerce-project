import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

import './Banner.css';

const slides = [
  {
    subtitle: 'New Arrival Collection',
    title: 'Elevate Your <br/> <span>Lifestyle</span>',
    desc: 'Discover our exclusive new arrivals. Hand-picked premium items designed to make you stand out from the crowd.',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1200',
    category: "women's clothing"
  },
  {
    subtitle: 'Smart Tech Devices',
    title: 'Future of <br/> <span>Technology</span>',
    desc: 'Upgrade your digital life with our cutting-edge electronics and smart devices for your home and office.',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1200',
    category: 'electronics'
  },
  {
    subtitle: 'Luxury Accessories',
    title: 'Unmatched <br/> <span>Elegance</span>',
    desc: 'Accessorize with premium jewelry. Classic, modern, and bespoke pieces for every special moment.',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200',
    category: 'jewelery'
  },
  {
    subtitle: 'Premium Footwear',
    title: 'Step Into <br/> <span>Comfort</span>',
    desc: 'Explore our latest collection of premium footwear designed for style, durability, and ultimate comfort.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1200',
    category: 'Footwear'
  },
  {
    subtitle: 'Modern Home Decor',
    title: 'Revamp Your <br/> <span>Space</span>',
    desc: 'Transform your living space with our elegant home decor collection, featuring minimalist and chic designs.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200',
    category: 'Home Decor'
  }
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <div className="hero-banner">
      <div className="banner-slider">
        {slides.map((slide, index) => (
          <div className={`slide ${index === current ? 'active' : ''}`} key={index}>
            <div className="banner-bg-image" style={{ backgroundImage: `url(${slide.image})` }}></div>
            <div className="banner-overlay"></div>
            
            <div className="container banner-content-wrapper">
              <div className="banner-content">
                <div className="banner-badge">
                  <Sparkles size={16} className="text-primary"/>
                  <span className="banner-subtitle">{slide.subtitle}</span>
                </div>
                <h1 dangerouslySetInnerHTML={{ __html: slide.title }}></h1>
                <p>{slide.desc}</p>
                <div className="banner-btns">
                  <Link to={`/products?category=${slide.category}`} className="btn-modern">
                    <span>Shop Collection</span> 
                    <div className="btn-icon">
                      <ArrowRight size={20} />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <div className="banner-navigation container">
          <div className="slider-controls">
            <button className="slider-nav prev" onClick={prevSlide} aria-label="Previous Slide">
              <ChevronLeft size={24} />
            </button>
            <button className="slider-nav next" onClick={nextSlide} aria-label="Next Slide">
              <ChevronRight size={24} />
            </button>
          </div>
          
          <div className="slider-dots-modern">
            {slides.map((_, i) => (
              <div 
                key={i} 
                className={`dot-modern ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              >
                <div className="dot-progress"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
