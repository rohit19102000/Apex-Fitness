import { motion } from "framer-motion";
import { trainersData } from "../data/fitnessData";
import { fadeIn, staggerContainer } from "../animations/motion";

const Trainers = () => {
  return (
    <section id="trainers" className="py-24 bg-bg-light relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute right-0 bottom-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-heading text-lg font-bold tracking-wide uppercase block mb-3">
            ELITE COACHES
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-text-white mb-4 tracking-athletic">
            MEET THE APEX ELITE TEAM
          </h2>
          <div className="w-24 h-[2px] bg-primary mx-auto mb-6" />
          <p className="font-body text-sm md:text-base text-text-muted max-w-xl mx-auto">
            Train under national-level athletes, biometrics experts, and lifestyle coaches dedicated to guiding you through a safe, high-performance journey.
          </p>
        </div>

        {/* Trainers Grid */}
        <motion.div
          variants={staggerContainer(0.15, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {trainersData.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              variants={fadeIn("up", "spring", index * 0.1, 0.75)}
              className="bg-bg-dark border border-white/5 rounded-sm overflow-hidden group shadow-2xl relative cursor-default"
            >
              {/* Photo Area */}
              <div className="relative h-[340px] w-full overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-108"
                  loading="lazy"
                />
                
                {/* Social Overlay on Hover */}
                <div className="absolute inset-0 bg-bg-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-10">
                  {trainer.socials.map((social, idx) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={idx}
                        href={social.link}
                        whileHover={{ scale: 1.2, rotate: 5 }}
                        className="w-10 h-10 bg-primary text-bg-dark flex items-center justify-center rounded-sm transition-colors duration-300 hover:bg-primary-light cursor-pointer shadow-lg"
                      >
                        <Icon size={16} />
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              {/* Trainer Meta Data */}
              <div className="p-6 relative z-20 border-t border-white/5">
                <h3 className="font-heading text-2xl font-bold text-text-white group-hover:text-primary transition-colors duration-300 uppercase">
                  {trainer.name}
                </h3>
                <span className="font-body text-xs text-text-muted mt-1 block font-medium">
                  {trainer.specialty}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Trainers;
