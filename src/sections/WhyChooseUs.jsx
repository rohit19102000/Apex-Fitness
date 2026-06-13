import { motion } from "framer-motion";
import AnimatedCounter from "../components/AnimatedCounter";
import { statsData } from "../data/fitnessData";
import { fadeIn, staggerContainer } from "../animations/motion";

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-bg-dark relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-heading text-lg font-bold tracking-wide uppercase block mb-3">
            WHY CHOOSE APEX
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-text-white mb-4 tracking-athletic">
            UNRIVALED TRAINING STANDARDS
          </h2>
          <div className="w-20 h-[2px] bg-primary mx-auto" />
        </div>

        {/* Stats Grid */}
        <motion.div
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={fadeIn("up", "spring", idx * 0.1, 0.75)}
              className="glass-panel p-8 rounded-sm text-center flex flex-col items-center justify-center border border-white/5 shadow-xl relative overflow-hidden group hover:border-primary/20"
            >
              {/* Dynamic top gold border accent */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              
              <div className="flex items-baseline mb-2">
                <AnimatedCounter 
                  value={stat.value} 
                  suffix={stat.suffix} 
                  duration={2} 
                />
              </div>

              <span className="font-heading text-lg md:text-xl text-text-white uppercase tracking-wider font-semibold">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
