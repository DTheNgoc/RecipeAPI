import React, { useState, useEffect } from 'react';
import Slide from './Slide';
import SlideIndicators from './SlideIndicators';
import ButtonAction from './ButtonAction';
import slideData from '../../data/slide/slideData';
import '../../assets/slide/styles.css';

function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slideData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  
  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slideData.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % slideData.length
    );
  };

  return (
    <section id='home' className='relative w-full overflow-hidden rounded-lg shadow-lg mt-6'>
      <div
        className='flex transition-transform duration-500 ease-in-out'
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slideData.map((slide, index) => (
          <Slide
            key={index}
            slide={slide}
          />
        ))}
      </div>
      <SlideIndicators
        currentIndex={currentIndex}
        count={slideData.length}
        onClick={setCurrentIndex}
      />
      <ButtonAction
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  )
}

export default HeroSlider
