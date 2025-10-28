'use client';

import { useState } from 'react';
import styles from './WhyTorino.module.css';

const WhyTorino = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    { id: 1, image: '/images/1.svg' },
    { id: 2, image: '/images/2.svg' },
    { id: 3, image: '/images/3.svg' },
    { id: 4, image: '/images/4.svg' }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <div className={styles.title}>
          <div className={styles.icon}>؟</div>
          <h2 className={styles.titleText}>
            چرا <span className={styles.torinoHighlight}>تورینو</span>
          </h2>
        </div>
        
        <h3 className={styles.subtitle}>
          تور طبیعت گردی و تاریخی
        </h3>
        
        <p className={styles.description}>
          اگر دوست داشته باشید که یک جاذبه طبیعی را از نزدیک ببینید و در دل طبیعت چادر بزنید یا در یک اقامتگاه بوم گردی اتاق بگیرید، باید تورهای طبیعت‌گردی را خریداری کنید. اما اگر بخواهید از جاذبه‌های گردشگری و آثار تاریخی یک مقصد خاص بازدید کنید، می‌توانید تورهای فرهنگی و تاریخی را خریداری کنید.
        </p>
      </div>

      <div className={styles.slider}>
        <div className={styles.sliderContainer}>
          {slides.map((slide, index) => (
            <div 
              key={slide.id}
              className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
              onClick={() => goToSlide(index)}
            >
              <img 
                src={slide.image} 
                alt={`نمایش ${index + 1}`}
                className={styles.slideImage}
              />
            </div>
          ))}
        </div>
        
        <div className={styles.navigation}>
          <button 
            className={styles.navButton}
            onClick={prevSlide}
            disabled={currentSlide === 0}
          >
            ‹
          </button>
          
          <div className={styles.counter}>
            {currentSlide + 1} / {slides.length}
          </div>
          
          <button 
            className={styles.navButton}
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
          >
            ›
          </button>
        </div>

        <div className={styles.dotNavigation}>
          {slides.map((_, index) => (
            <div
              key={index}
              className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyTorino;