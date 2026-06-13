import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaMagnifyingGlass, FaXmark, FaBars } from "react-icons/fa6";
import { navLinks } from "../data/fitnessData";
import { navVariants } from "../animations/motion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        variants={navVariants}
        initial="hidden"
        animate="show"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out py-5 ${
          scrolled
            ? "glass-navbar py-3 shadow-2xl"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex flex-col items-start select-none group">
            <span className="font-heading text-2xl md:text-3xl font-bold tracking-athletic text-text-white transition-colors duration-300 group-hover:text-primary">
              APEX <span className="text-primary group-hover:text-text-white transition-colors duration-300">FITNESS</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center space-x-8">
            <ul className="flex space-x-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-body text-xs font-semibold uppercase tracking-wider text-text-muted hover:text-primary transition-colors duration-300 relative py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="flex items-center space-x-6 pl-4 border-l border-white/10">
              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen(true)}
                className="text-text-muted hover:text-primary transition-colors duration-300 cursor-pointer"
                aria-label="Search site"
              >
                <FaMagnifyingGlass size={16} />
              </button>

              {/* Book Trial Button */}
              <a
                href="#contact"
                className="px-6 py-2.5 bg-primary text-bg-dark text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-all duration-300 ease-in-out rounded-sm gold-box-glow-hover hover:-translate-y-0.5"
              >
                Book Trial
              </a>
            </div>
          </div>

          {/* Mobile Actions & Menu Toggle */}
          <div className="flex xl:hidden items-center space-x-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-text-muted hover:text-primary transition-colors duration-300 cursor-pointer"
              aria-label="Search site"
            >
              <FaMagnifyingGlass size={16} />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-text-white hover:text-primary transition-colors duration-300 cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <FaXmark size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="xl:hidden bg-bg-dark border-t border-white/5 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col space-y-6">
                <ul className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block font-body text-sm font-semibold uppercase tracking-wider text-text-white hover:text-primary transition-colors duration-300 py-2 border-b border-white/5"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3.5 bg-primary text-bg-dark font-bold uppercase tracking-wider text-sm hover:bg-primary-light transition-all duration-300 ease-in-out rounded-sm inline-block"
                >
                  Book Trial
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Floating Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-bg-dark/95 z-50 flex items-center justify-center p-6 backdrop-blur-md"
          >
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-6 right-6 text-text-white hover:text-primary transition-colors duration-300 cursor-pointer p-2"
              aria-label="Close search"
            >
              <FaXmark size={28} />
            </button>

            <motion.form
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ delay: 0.1 }}
              onSubmit={handleSearchSubmit}
              className="w-full max-w-2xl relative"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programs, schedules, membership plans..."
                className="w-full bg-transparent border-b-2 border-white/20 focus:border-primary py-4 px-2 text-xl md:text-2xl text-text-white outline-none font-body transition-colors duration-300"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors duration-300 p-2 cursor-pointer"
              >
                <FaMagnifyingGlass size={24} />
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
