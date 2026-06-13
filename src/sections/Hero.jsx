import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { FaChevronUp, FaChevronDown } from "react-icons/fa6";
import heroBattleRope from "../assets/hero-battle-ropes.png";

const slides = [
  {
    id: 1,
    image: heroBattleRope,
    bgPosition: "right center",
    label: "TRAIN HARD. LIVE STRONG.",
    heading: (
      <>
        BECOME THE <br />
        <span className="text-primary gold-glow">BEST VERSION</span> <br />
        OF YOURSELF
      </>
    ),
    description: "Push beyond your limits with world-class equipment, expert trainers, and a fitness community built for champions.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80",
    bgPosition: "center 30%",
    label: "ELITE COACHING. RAW POWER.",
    heading: (
      <>
        UNLEASH YOUR <br />
        <span className="text-primary gold-glow">INNER ANIMAL</span> <br />
        AT APEX FITNESS
      </>
    ),
    description: "Access premium strength equipment, structured bodybuilding programs, and metric-tracked functional training.",
  }
];

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(0); // -1: prev, 1: next

  const { scrollY } = useScroll();
  // Parallax effect: translate background image vertically down slightly on scroll
  const bgY = useTransform(scrollY, [0, 800], [0, 150]);
  // Background scale zoom effect on scroll
  const bgScale = useTransform(scrollY, [0, 800], [1.05, 1.15]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(timer);
  }, [activeSlide]);

  // Slide transition variants
  const bgVariants = {
    enter: () => ({
      opacity: 0,
      scale: 1.1,
    }),
    center: {
      opacity: 1,
      scale: 1.05,
      transition: {
        opacity: { duration: 1.2, ease: "easeOut" },
        scale: { duration: 10, ease: "linear" } // Slow zoom-in on load
      }
    },
    exit: () => ({
      opacity: 0,
      transition: { duration: 1 }
    })
  };

  const textVariants = {
    hidden: {
      x: -50,
      opacity: 0
    },
    show: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
        duration: 0.8
      }
    }
  };

  const descVariants = {
    hidden: {
      y: 20,
      opacity: 0
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: 0.2
      }
    }
  };

  const btnVariants = {
    hidden: {
      y: 20,
      opacity: 0
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: 0.4
      }
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-bg-dark flex items-center"
    >
      {/* Background Image Container with Parallax and Scale */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeSlide}
            custom={direction}
            variants={bgVariants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{
              y: bgY,
              scale: bgScale,
              backgroundImage: `url(${slides[activeSlide].image})`,
              backgroundPosition: slides[activeSlide].bgPosition,
            }}
            className="absolute inset-0 bg-cover bg-no-repeat w-full h-full"
          />
        </AnimatePresence>

        {/* Premium Dark Gradient Overlay */}
        {/* left-to-right to maintain text readability on left while keeping woman visible on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/80 md:via-bg-dark/70 lg:via-bg-dark/45 to-transparent z-10" />
        {/* bottom gradient to blend into next section */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent z-10" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full pt-16">
        <div className="max-w-xl md:max-w-2xl lg:max-w-3xl text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="flex flex-col"
            >
              {/* Small Label */}
              <motion.span
                variants={textVariants}
                className="text-primary font-heading text-lg md:text-xl font-bold tracking-wide uppercase block mb-4"
              >
                {slides[activeSlide].label}
              </motion.span>

              {/* Main Heading */}
              <motion.h1
                variants={textVariants}
                className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-text-white leading-[0.95] mb-6 tracking-athletic"
              >
                {slides[activeSlide].heading}
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={descVariants}
                className="font-body text-sm md:text-base text-text-muted leading-relaxed mb-10 max-w-lg"
              >
                {slides[activeSlide].description}
              </motion.p>

              {/* Buttons */}
              <motion.div
                variants={btnVariants}
                className="flex flex-wrap gap-4"
              >
                <a
                  href="#contact"
                  className="px-8 py-4 bg-primary text-bg-dark font-body text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300 rounded-sm hover:bg-primary-light hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(247,198,0,0.25)]"
                >
                  Join Now
                </a>
                <a
                  href="#programs"
                  className="px-8 py-4 bg-transparent border border-white/20 text-text-white hover:border-primary hover:text-primary font-body text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300 rounded-sm hover:-translate-y-1"
                >
                  View Programs
                </a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right Side Slider Controls (Inspired by Peaker) */}
      <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center space-y-4">
        <button
          onClick={handlePrev}
          className="w-12 h-12 border border-white/10 hover:border-primary text-text-white hover:text-primary flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 cursor-pointer bg-bg-dark/40 backdrop-blur-sm"
          aria-label="Previous Slide"
        >
          <FaChevronUp size={14} />
        </button>
        <button
          onClick={handleNext}
          className="w-12 h-12 border border-white/10 hover:border-primary text-text-white hover:text-primary flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 cursor-pointer bg-bg-dark/40 backdrop-blur-sm"
          aria-label="Next Slide"
        >
          <FaChevronDown size={14} />
        </button>
      </div>

      {/* Bottom Right Slide Indicator */}
      <div className="absolute bottom-10 right-6 md:right-12 z-20 font-heading text-2xl tracking-wider select-none text-text-white">
        <span className="text-primary font-bold">0{activeSlide + 1}</span>
        <span className="text-white/30 mx-1">/</span>
        <span className="text-white/60">0{slides.length}</span>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none">
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2 font-body">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-[2px] h-12 bg-gradient-to-b from-primary to-transparent"
        />
      </div>
    </section>
  );
};

export default Hero;
