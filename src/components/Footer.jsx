import { useState } from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPaperPlane } from "react-icons/fa6";
import { navLinks } from "../data/fitnessData";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail("");
      }, 4000);
    }
  };

  const programsQuickLinks = [
    "Strength Training",
    "Functional Fitness",
    "Weight Loss Coaching",
    "Cardio Conditioning",
    "CrossFit / Cross Training",
    "1-on-1 Personal Coaching",
  ];

  return (
    <footer className="bg-bg-dark border-t border-white/5 pt-20 pb-8 relative overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-primary/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute left-0 top-0 w-[300px] h-[300px] bg-primary/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand Info (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <a href="#home" className="flex flex-col items-start mb-6 select-none">
              <span className="font-heading text-2xl md:text-3xl font-bold tracking-athletic text-text-white">
                APEX <span className="text-primary">FITNESS</span>
              </span>
            </a>
            <p className="font-body text-sm text-text-muted leading-relaxed mb-6 max-w-sm">
              Push beyond your physical and mental limits with elite equipment, specialized coaching, and an empowering atmosphere designed for champions.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {[
                { icon: FaFacebookF, href: "#" },
                { icon: FaTwitter, href: "#" },
                { icon: FaInstagram, href: "#" },
                { icon: FaLinkedinIn, href: "#" },
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    className="w-10 h-10 bg-white/5 hover:bg-primary hover:text-bg-dark text-text-white flex items-center justify-center rounded-sm transition-all duration-300 border border-white/5 hover:border-primary cursor-pointer"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-lg font-semibold uppercase tracking-wider text-text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3 font-body text-sm text-text-muted">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-primary transition-colors duration-300 flex items-center gap-1 group"
                  >
                    <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">&rarr;</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-lg font-semibold uppercase tracking-wider text-text-white mb-6">
              Our Programs
            </h4>
            <ul className="space-y-3 font-body text-sm text-text-muted">
              {programsQuickLinks.map((prog, idx) => (
                <li key={idx}>
                  <a
                    href="#programs"
                    className="hover:text-primary transition-colors duration-300 flex items-center gap-1 group"
                  >
                    <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">&rarr;</span>
                    {prog}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter Signup (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-lg font-semibold uppercase tracking-wider text-text-white mb-6">
              Join Newsletter
            </h4>
            <p className="font-body text-sm text-text-muted mb-4 leading-relaxed">
              Subscribe to get training tips, exclusive deals, and upcoming events info straight to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-white/5 border border-white/10 focus:border-primary py-3 px-4 pr-12 text-sm text-text-white outline-none rounded-sm font-body transition-colors duration-300"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 text-text-muted hover:text-primary transition-colors duration-300 cursor-pointer flex items-center justify-center"
                aria-label="Subscribe"
              >
                <FaPaperPlane size={14} />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-primary font-semibold mt-2 animate-pulse">
                Successfully subscribed! Check your inbox.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="font-body text-xs text-text-muted">
            &copy; {new Date().getFullYear()} APEX FITNESS. All Rights Reserved. Built for champions.
          </p>
          <div className="flex gap-6 font-body text-xs text-text-muted">
            <a href="#" className="hover:text-primary transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors duration-300">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
