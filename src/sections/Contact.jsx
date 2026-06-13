import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCalendarCheck, FaClock, FaLocationDot, FaPhone } from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    program: "",
    date: "",
    time: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  const programs = [
    "Strength Training",
    "Functional Fitness",
    "Weight Loss Coaching",
    "Cardio Conditioning",
    "Cross Training",
    "Personal Coaching (1-on-1)",
  ];

  const times = [
    "06:00 AM",
    "08:00 AM",
    "10:00 AM",
    "12:00 PM",
    "02:00 PM",
    "04:00 PM",
    "06:00 PM",
    "08:00 PM",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.program || !formData.date || !formData.time) {
      alert("Please fill in all details for your free trial.");
      return;
    }
    
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsBooked(true);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      program: "",
      date: "",
      time: "",
    });
    setIsBooked(false);
  };

  return (
    <section id="contact" className="py-24 bg-bg-dark relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute right-0 bottom-0 w-[600px] h-[600px] bg-primary/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute left-0 top-0 w-[400px] h-[400px] bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="glass-panel rounded-sm overflow-hidden shadow-2xl border border-white/5 bg-bg-dark/40">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Column: CTA Info (5 cols) */}
            <div className="lg:col-span-5 bg-bg-dark p-10 md:p-14 border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col justify-between">
              <div>
                <span className="text-primary font-heading text-lg font-bold tracking-wide uppercase block mb-3">
                  READY TO TRANSFORM YOUR BODY?
                </span>
                <h2 className="font-heading text-4xl md:text-6xl font-bold text-text-white mb-6 leading-none tracking-athletic">
                  START YOUR FITNESS <span className="text-primary">JOURNEY TODAY</span> WITH APEX.
                </h2>
                <p className="font-body text-sm text-text-muted leading-relaxed mb-8">
                  Sign up for a complimentary 1-day pass. Experience our facility, join a class, consult with an elite trainer, and find your passion.
                </p>

                {/* Location & Contact Info */}
                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="text-primary mt-1"><FaLocationDot /></div>
                    <div>
                      <h4 className="font-heading text-lg font-bold uppercase tracking-wider text-text-white">Apex Facility Location</h4>
                      <p className="font-body text-sm text-text-muted mt-1">104 Premium Plaza, High Street, Mumbai</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="text-primary mt-1"><FaPhone /></div>
                    <div>
                      <h4 className="font-heading text-lg font-bold uppercase tracking-wider text-text-white">Member Hotline</h4>
                      <p className="font-body text-sm text-text-muted mt-1">+91 22 5555 1234</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="border-t border-white/5 pt-8">
                <h4 className="font-heading text-lg font-bold uppercase tracking-wider text-text-white mb-4 flex items-center gap-2">
                  <FaClock className="text-primary" /> Facility Hours
                </h4>
                <div className="space-y-2 font-body text-xs text-text-muted">
                  <div className="flex justify-between"><span>Monday - Friday</span><span className="text-text-white font-medium">06:00 AM - 10:00 PM</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span className="text-text-white font-medium">08:00 AM - 08:00 PM</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span className="text-primary font-semibold uppercase tracking-wider">08:00 AM - 04:00 PM</span></div>
                </div>
              </div>
            </div>

            {/* Right Column: Form (7 cols) */}
            <div className="lg:col-span-7 p-10 md:p-14 flex flex-col justify-center min-h-[500px]">
              <AnimatePresence mode="wait">
                {!isBooked ? (
                  <motion.form
                    key="trial-form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="flex flex-col space-y-2">
                        <label htmlFor="booking-name" className="font-body text-xs font-bold uppercase tracking-wider text-text-muted">Full Name</label>
                        <input
                          type="text"
                          id="booking-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full bg-bg-dark border border-white/10 focus:border-primary py-3 px-4 text-sm font-body text-text-white outline-none transition-colors duration-300 rounded-sm"
                          placeholder="e.g. Marcus Carter"
                        />
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col space-y-2">
                        <label htmlFor="booking-email" className="font-body text-xs font-bold uppercase tracking-wider text-text-muted">Email Address</label>
                        <input
                          type="email"
                          id="booking-email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-bg-dark border border-white/10 focus:border-primary py-3 px-4 text-sm font-body text-text-white outline-none transition-colors duration-300 rounded-sm"
                          placeholder="e.g. marcus@example.com"
                        />
                      </div>
                    </div>

                    {/* Program dropdown */}
                    <div className="flex flex-col space-y-2">
                      <label htmlFor="booking-program" className="font-body text-xs font-bold uppercase tracking-wider text-text-muted">Select Program</label>
                      <select
                        id="booking-program"
                        name="program"
                        value={formData.program}
                        onChange={handleChange}
                        required
                        className="w-full bg-bg-dark border border-white/10 focus:border-primary py-3 px-4 text-sm font-body text-text-white/70 outline-none transition-colors duration-300 rounded-sm cursor-pointer"
                      >
                        <option value="" disabled>Choose a fitness program...</option>
                        {programs.map((prog) => (
                          <option key={prog} value={prog} className="bg-bg-dark text-text-white">{prog}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Date picker */}
                      <div className="flex flex-col space-y-2">
                        <label htmlFor="booking-date" className="font-body text-xs font-bold uppercase tracking-wider text-text-muted">Select Date</label>
                        <input
                          type="date"
                          id="booking-date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          className="w-full bg-bg-dark border border-white/10 focus:border-primary py-3 px-4 text-sm font-body text-text-white outline-none transition-colors duration-300 rounded-sm cursor-pointer"
                        />
                      </div>

                      {/* Time slot */}
                      <div className="flex flex-col space-y-2">
                        <label htmlFor="booking-time" className="font-body text-xs font-bold uppercase tracking-wider text-text-muted">Select Time</label>
                        <select
                          id="booking-time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          className="w-full bg-bg-dark border border-white/10 focus:border-primary py-3 px-4 text-sm font-body text-text-white/70 outline-none transition-colors duration-300 rounded-sm cursor-pointer"
                        >
                          <option value="" disabled>Choose a preferred time...</option>
                          {times.map((tm) => (
                            <option key={tm} value={tm} className="bg-bg-dark text-text-white">{tm}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 bg-primary hover:bg-primary-light text-bg-dark font-body text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_8px_20px_rgba(247,198,0,0.25)]"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-bg-dark border-t-transparent rounded-full animate-spin" />
                          Scheduling Trial Session...
                        </>
                      ) : (
                        "GET STARTED"
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-8 flex flex-col items-center"
                  >
                    <div className="w-16 h-16 bg-primary/10 border border-primary text-primary rounded-full flex items-center justify-center mb-6">
                      <FaCalendarCheck size={28} />
                    </div>
                    <h3 className="font-heading text-3xl font-bold text-text-white mb-4 uppercase">
                      Free Trial Requested!
                    </h3>
                    <p className="font-body text-sm text-text-muted max-w-md mx-auto leading-relaxed mb-8">
                      Thank you, <strong className="text-primary">{formData.name}</strong>. Your 1-day pass for <strong className="text-primary">{formData.program}</strong> is scheduled for <strong className="text-primary">{formData.date}</strong> at <strong className="text-primary">{formData.time}</strong>. An SMS and email invitation has been dispatched.
                    </p>
                    <button
                      onClick={handleReset}
                      className="px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-bg-dark transition-all duration-300 font-body text-xs font-bold uppercase tracking-wider rounded-sm cursor-pointer"
                    >
                      Schedule Another Session
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
