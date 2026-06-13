import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { membershipPlans } from "../data/fitnessData";
import { fadeIn, staggerContainer } from "../animations/motion";

const Membership = () => {
  return (
    <section id="membership" className="py-24 bg-bg-light relative">
      {/* Background radial accent */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-heading text-lg font-bold tracking-wide uppercase block mb-3">
            MEMBERSHIP PLANS
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-text-white mb-4 tracking-athletic">
            INVEST IN YOUR PERFORMANCE
          </h2>
          <div className="w-24 h-[2px] bg-primary mx-auto mb-6" />
          <p className="font-body text-sm md:text-base text-text-muted max-w-xl mx-auto">
            Choose the membership tier that fits your athletic goals. All memberships provide access to our premium facilities.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <motion.div
          variants={staggerContainer(0.1, 0.15)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
        >
          {membershipPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={fadeIn("up", "spring", index * 0.15, 0.85)}
              whileHover={{ y: plan.featured ? -10 : -5 }}
              className={`glass-panel p-8 md:p-10 rounded-sm flex flex-col justify-between relative transition-all duration-300 ${
                plan.featured 
                  ? "border-primary/50 shadow-2xl scale-102 bg-bg-dark md:-translate-y-2" 
                  : "border-white/5 shadow-xl bg-bg-dark/30"
              }`}
            >
              {/* Featured Badge */}
              {plan.featured && (
                <span className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-bg-dark text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-sm">
                  MOST POPULAR
                </span>
              )}

              <div>
                {/* Plan Name & Price */}
                <h3 className="font-heading text-3xl font-bold text-text-white mb-4 uppercase">
                  {plan.name}
                </h3>
                <div className="flex items-baseline mb-6 border-b border-white/5 pb-6">
                  <span className="font-heading text-5xl md:text-6xl font-bold text-primary">
                    {plan.price}
                  </span>
                  <span className="font-body text-sm text-text-muted ml-2">
                    / {plan.billing}
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-text-muted leading-relaxed">
                      <FaCheckCircle className="text-primary mt-1 flex-shrink-0" size={14} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-auto pt-6 border-t border-white/5">
                <a
                  href="#contact"
                  className={`w-full py-3.5 font-body text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-sm inline-block text-center cursor-pointer ${
                    plan.featured
                      ? "bg-primary text-bg-dark hover:bg-primary-light gold-box-glow hover:shadow-[0_8px_20px_rgba(247,198,0,0.3)]"
                      : "bg-transparent border border-white/20 text-text-white hover:border-primary hover:text-primary"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Membership;
