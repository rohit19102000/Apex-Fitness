import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { testimonialsData } from "../data/fitnessData";

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [current]);

  // Framer Motion slide variants
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
      },
    }),
  };

  return (
    <section id="testimonials" className="py-24 bg-bg-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-primary/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-heading text-lg font-bold tracking-wide uppercase block mb-3">
            TESTIMONIALS
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-text-white mb-4 tracking-athletic">
            WHAT ATHLETES SAY
          </h2>
          <div className="w-20 h-[2px] bg-primary mx-auto" />
        </div>

        {/* Carousel Container */}
        <div className="relative glass-panel p-10 md:p-16 rounded-sm shadow-2xl border border-white/5 bg-bg-dark/45 min-h-[350px] flex flex-col justify-center">
          
          {/* Quote Icon */}
          <div className="text-primary/10 absolute top-8 left-8 text-5xl md:text-6xl">
            <FaQuoteLeft />
          </div>

          <div className="relative overflow-hidden flex-grow flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full text-center flex flex-col items-center"
              >
                {/* Rating Stars */}
                <div className="flex gap-1.5 text-primary mb-6">
                  {[...Array(testimonialsData[current].rating)].map((_, i) => (
                    <FaStar key={i} className="text-sm md:text-base" />
                  ))}
                </div>

                {/* Quote Text */}
                <blockquote className="font-body text-base md:text-xl text-text-white/90 leading-relaxed italic mb-8 max-w-2xl">
                  "{testimonialsData[current].quote}"
                </blockquote>

                {/* Client Profile */}
                <div>
                  <h4 className="font-heading text-xl font-bold text-text-white uppercase tracking-wider">
                    {testimonialsData[current].name}
                  </h4>
                  <span className="font-body text-xs text-primary/80 font-medium">
                    {testimonialsData[current].role}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-6 z-20">
            <button
              onClick={handlePrev}
              className="p-3 bg-bg-dark border border-white/5 hover:border-primary hover:text-primary text-text-white transition-all duration-300 rounded-sm cursor-pointer"
              aria-label="Previous Testimonial"
            >
              <FaChevronLeft size={14} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-6 z-20">
            <button
              onClick={handleNext}
              className="p-3 bg-bg-dark border border-white/5 hover:border-primary hover:text-primary text-text-white transition-all duration-300 rounded-sm cursor-pointer"
              aria-label="Next Testimonial"
            >
              <FaChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Bullet Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > current ? 1 : -1);
                setCurrent(index);
              }}
              className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                index === current ? "w-8 bg-primary" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to testimonial slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
