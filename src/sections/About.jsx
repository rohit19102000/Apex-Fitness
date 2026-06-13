import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../animations/motion";

const About = () => {
  return (
    <section id="about" className="py-24 bg-bg-dark relative overflow-hidden">
      {/* Background Accent Element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute left-0 top-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Image with Luxury Framing */}
          <motion.div
            variants={fadeIn("right", "tween", 0.2, 0.8)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative order-2 lg:order-1"
          >
            {/* Elegant double border framing */}
            <div className="absolute -inset-3 border border-primary/20 translate-x-3 translate-y-3 z-0" />
            
            <div className="relative z-10 overflow-hidden shadow-2xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80"
                alt="Apex Fitness Cinematic Gym Floor"
                className="w-full h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              {/* Image dark overlay */}
              <div className="absolute inset-0 bg-bg-dark/20" />
            </div>
            
            {/* Small floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-bg-dark px-6 py-4 shadow-xl z-20 border border-primary-light/20 hidden sm:block">
              <span className="font-heading text-2xl font-bold tracking-wider block">EST. 2011</span>
              <span className="font-body text-[10px] tracking-[0.2em] uppercase font-bold text-bg-dark/70">Apex Training Ground</span>
            </div>
          </motion.div>

          {/* Right Column: Content and Story */}
          <motion.div
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col justify-center order-1 lg:order-2"
          >
            <span className="text-primary font-heading text-lg font-bold tracking-wide uppercase block mb-3">
              ABOUT APEX FITNESS
            </span>
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-text-white mb-6 leading-tight tracking-athletic">
              THE ULTIMATE TRAINING GROUND FOR CHAMPIONS
            </h2>
            <div className="w-20 h-[2px] bg-primary mb-8" />
            
            <p className="font-body text-sm md:text-base text-text-muted leading-relaxed mb-6">
              Founded in 2011, Apex Fitness was established with a single vision: to create an environment where passion meets purpose. We are not just a gym; we are a community built for individuals dedicated to pushing boundaries, breaking plateaus, and achieving peak athletic performance.
            </p>
            <p className="font-body text-sm text-text-muted/70 leading-relaxed mb-8">
              Our 15,000 sq. ft. facility features custom hammer strength rigs, Olympic lifting platforms, premium cardio sections, and an indoor turf field. Whether you are a competitive athlete or just beginning your transformation journey, our elite coaches are committed to executing your perfect roadmap.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
              <div>
                <h4 className="font-heading text-xl font-bold text-text-white mb-2 uppercase">World-Class Equipment</h4>
                <p className="font-body text-xs text-text-muted">Biometrically optimized weight machines and certified lifting rigs.</p>
              </div>
              <div>
                <h4 className="font-heading text-xl font-bold text-text-white mb-2 uppercase">Elite Coaching Team</h4>
                <p className="font-body text-xs text-text-muted">National level athletes and performance nutritionists at your service.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
