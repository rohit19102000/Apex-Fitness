import { motion } from "framer-motion";
import { galleryData } from "../data/fitnessData";
import { fadeIn, staggerContainer } from "../animations/motion";

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-bg-dark relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-heading text-lg font-bold tracking-wide uppercase block mb-3">
            VISUAL PORTFOLIO
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-text-white mb-4 tracking-athletic">
            LIFE AT APEX FITNESS
          </h2>
          <div className="w-20 h-[2px] bg-primary mx-auto mb-6" />
          <p className="font-body text-sm md:text-base text-text-muted max-w-xl mx-auto">
            A visual showcase of intense training sessions, elite lifting zones, recovery rooms, and the high-energy vibe of our facility.
          </p>
        </div>

        {/* Masonry CSS Grid */}
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="masonry-grid"
        >
          {galleryData.map((image, index) => (
            <motion.div
              key={index}
              variants={fadeIn("up", "spring", index * 0.1, 0.75)}
              className="masonry-item overflow-hidden group relative border border-white/5 rounded-sm cursor-pointer shadow-xl"
            >
              {/* Image with zoom effect */}
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-auto object-cover transition-transform duration-700 ease-in-out group-hover:scale-108"
                loading="lazy"
              />
              
              {/* Dark Hover Overlay */}
              <div className="absolute inset-0 bg-bg-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10 flex flex-col justify-end p-6" />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                <span className="text-primary font-heading text-sm tracking-wider uppercase font-semibold mb-1">
                  {image.category}
                </span>
                <h3 className="font-heading text-2xl font-bold text-text-white tracking-wide uppercase">
                  {image.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Gallery;
