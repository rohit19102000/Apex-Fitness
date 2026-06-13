import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Programs from "../sections/Programs";
import WhyChooseUs from "../sections/WhyChooseUs";
import Trainers from "../sections/Trainers";
import Gallery from "../sections/Gallery";
import Membership from "../sections/Membership";
import Testimonials from "../sections/Testimonials";
import Contact from "../sections/Contact";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="relative min-h-screen bg-bg-dark text-text-white overflow-hidden selection:bg-primary selection:text-bg-dark font-body">
      {/* Luxury dynamic noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Navigation */}
      <Navbar />

      <main>
        {/* Sections */}
        <Hero />
        <About />
        <Programs />
        <WhyChooseUs />
        <Trainers />
        <Gallery />
        <Membership />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
