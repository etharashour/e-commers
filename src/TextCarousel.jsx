import React, { useState, useEffect } from "react";
import "./TextCarousel.css";

const TextCarousel = () => {
  const slides = [
    {
      topText: "FOR HUMANS WHO CARE PROPERLY",
      title: "THE GROSSEST PART OF YOUR DOG ISN’T WHAT YOU THINK.",
      desc1: "Washing their paws after walks isn’t pampering. It’s part of letting them live dirty and stay healthy.",
      desc2: "Shop now and enjoy exclusive offers.",
    },
    {
      topText: "FOR HUMANS WHO CARE PROPERLY",
      title: "Your dog’s pH is 7.0. Yours is 5.5. Still think you can share shampoo?",
      desc1: "Their pH is higher and more neutral than human skin. But most dog shampoos are just human formulas in cuter packaging. They strip skin, damage coats and cause problems.mud™ is pH-balanced for dogs. Because your dog isn’t a person.",
      desc2: "Join thousands of happy customers today!",
    },
    {
      topText: "FOR HUMANS WHO CARE PROPERLY",
      title: "A dog’s sense of smell is 100,000× stronger than yours.",
      desc1: "They can smell emotions. Cancer. You, in a crowd of a million strangers. Your dog’s nose is a superpower. You smell shampoo, they smell every molecule of it. That artificial “Calming Lavender” you love? To them, it’s a sensory assault. Horror show they can’t escape. mud™ smells like nothing. On purpose.",
      desc2: "Stay stylish, stay confident with us.",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="carousel-container">
      <div key={current} className="carousel-slide">
        <div className="slide-top">{slides[current].topText}</div>
        <div className="slide-title">{slides[current].title}</div>
        <div className="slide-desc">{slides[current].desc1}</div>
        <div className="slide-desc">{slides[current].desc2}</div>
      </div>

      <div className="carousel-controls">
        <button onClick={prevSlide}>&lt;</button>
        <button onClick={nextSlide}>&gt;</button>
      </div>
    </div>
  );
};

export default TextCarousel;
