import { motion } from "framer-motion";
import { programsData } from "../data/fitnessData";
import { fadeIn, staggerContainer } from "../animations/motion";

const Programs = () => {
  return (
    <section id="programs" className="py-24 bg-bg-light relative">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-heading text-lg font-bold tracking-wide uppercase block mb-3">
            EXPLORE PROGRAMS
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-text-white mb-4 tracking-athletic">
            BUILD YOUR ROADMAP TO SUCCESS
          </h2>
          <div className="w-24 h-[2px] bg-primary mx-auto mb-6" />
          <p className="font-body text-sm md:text-base text-text-muted max-w-xl mx-auto">
            Choose from our specialized training programs designed to challenge your body, sharpen your mind, and unlock your physical potential.
          </p>
        </div>

        {/* Programs Grid */}
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {programsData.map((prog, index) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.title}
                variants={fadeIn("up", "spring", index * 0.1, 0.75)}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-panel p-8 rounded-sm hover:border-primary/30 transition-all duration-300 relative group flex flex-col justify-between shadow-2xl cursor-default gold-box-glow-hover"
              >
                <div>
                  {/* Card Header (Icon) */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-4 bg-bg-dark rounded-sm text-primary border border-white/5 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-bg-dark transition-all duration-500">
                      <Icon className="text-3xl" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <h3 className="font-heading text-2xl font-bold text-text-white mb-3 tracking-wide uppercase">
                    {prog.title}
                  </h3>
                  <p className="font-body text-sm text-text-muted leading-relaxed mb-6">
                    {prog.description}
                  </p>
                </div>

                {/* Card CTA/Footer */}
                <div className="border-t border-white/5 pt-4 mt-auto">
                  <a
                    href="#contact"
                    className="font-body text-xs font-bold uppercase tracking-wider text-primary hover:text-primary-light transition-all duration-300 flex items-center gap-1.5"
                  >
                    Request Consultation <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Programs;
