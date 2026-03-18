import { motion } from 'motion/react';
import { 
  Globe, 
  Search, 
  Megaphone, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X,
  Instagram,
  Linkedin,
  Twitter,
  Mail,
  Phone
} from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-dark-text">Digital<span className="text-primary-teal">Raju</span></span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#services" className="text-body-text hover:text-primary-teal font-medium transition-colors">Services</a>
            <a href="#about" className="text-body-text hover:text-primary-teal font-medium transition-colors">About</a>
            <a href="#portfolio" className="text-body-text hover:text-primary-teal font-medium transition-colors">Portfolio</a>
            <a href="#contact" className="btn-gradient text-sm px-6 py-2.5">Get Started</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-dark-text">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 space-y-4"
        >
          <a href="#services" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-body-text">Services</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-body-text">About</a>
          <a href="#portfolio" onClick={() => setIsOpen(false)} className="block text-lg font-medium text-body-text">Portfolio</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block btn-gradient text-center">Get Started</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-4 bg-bg-mint overflow-hidden">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 text-center md:text-left"
      >
        <span className="inline-block py-1 px-4 rounded-full bg-primary-teal/10 text-primary-teal font-semibold text-sm mb-6">
          Available for New Projects
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          Scale Your Business with <span className="text-transparent bg-clip-text bg-linear-to-r from-bright-cyan to-deep-teal">Digital Excellence</span>
        </h1>
        <p className="text-lg md:text-xl text-body-text mb-10 max-w-2xl mx-auto md:mx-0">
          I help businesses grow through high-performance web development, data-driven SEO, and high-converting paid advertising strategies.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a href="#contact" className="btn-gradient flex items-center justify-center gap-2">
            Book Free Consultation <ArrowRight size={20} />
          </a>
          <a href="#portfolio" className="bg-white text-dark-text font-semibold py-3 px-8 rounded-lg border border-gray-200 hover:bg-gray-50 transition-all flex items-center justify-center">
            View My Work
          </a>
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 relative"
      >
        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
          <img 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" 
            alt="Digital Marketing Dashboard" 
            className="w-full h-auto"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Decorative elements */}
        <div className="absolute -top-6 -right-6 w-32 h-32 bg-linear-to-br from-bright-cyan to-deep-teal rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary-teal rounded-full opacity-10 blur-3xl"></div>
      </motion.div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description: "Custom, responsive websites built for speed and conversion. From landing pages to full-scale web apps.",
      icon: <Globe className="text-primary-teal" size={32} />,
    },
    {
      title: "SEO Optimization",
      description: "Rank higher on Google and drive organic traffic that actually converts into paying customers.",
      icon: <Search className="text-primary-teal" size={32} />,
    },
    {
      title: "Paid Advertising",
      description: "High-ROI campaigns on Meta, Instagram, and TikTok designed to scale your revenue rapidly.",
      icon: <Megaphone className="text-primary-teal" size={32} />,
    },
    {
      title: "Google My Business",
      description: "Dominate local search results and attract more customers to your physical or local service business.",
      icon: <MapPin className="text-primary-teal" size={32} />,
    }
  ];

  return (
    <section id="services" className="section-padding bg-bg-mint px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Services</h2>
          <p className="text-body-text max-w-2xl mx-auto">
            Specialized digital solutions tailored to help your business thrive in the modern online landscape.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="card-white flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-bg-mint flex items-center justify-center mb-6 group-hover:bg-linear-to-br group-hover:from-bright-cyan group-hover:to-deep-teal transition-all">
                <div className="group-hover:text-white transition-colors">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-body-text text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="section-padding bg-white px-4">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
      <div className="flex-1">
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600" 
            alt="Digital Raju" 
            className="rounded-3xl shadow-2xl w-full max-w-md mx-auto"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden lg:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-teal/10 flex items-center justify-center">
                <CheckCircle2 className="text-primary-teal" />
              </div>
              <div>
                <p className="text-2xl font-bold text-dark-text">50+</p>
                <p className="text-xs text-body-text">Projects Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex-1">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Meet Digital Raju</h2>
        <p className="text-lg text-body-text mb-6">
          With over 5 years of experience in the digital marketing and web development space, I've helped dozens of brands transform their online presence.
        </p>
        <p className="text-body-text mb-8">
          My approach is simple: I combine technical expertise with marketing psychology to build systems that don't just look good, but drive measurable business growth. Whether it's ranking on page 1 of Google or building a high-converting ad funnel, I'm committed to your success.
        </p>
        
        <ul className="space-y-4 mb-10">
          {['Results-Driven Strategy', 'Transparent Communication', 'Custom-Tailored Solutions', 'Ongoing Support & Growth'].map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <CheckCircle2 className="text-primary-teal" size={20} />
              <span className="font-medium text-dark-text">{item}</span>
            </li>
          ))}
        </ul>
        
        <a href="#contact" className="btn-gradient inline-block">Learn More About Me</a>
      </div>
    </div>
  </section>
);

const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Growth",
      category: "SEO & Web Dev",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "SaaS Lead Gen",
      category: "Paid Ads",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Local Service SEO",
      category: "SEO & GMB",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600",
    }
  ];

  return (
    <section id="portfolio" className="section-padding bg-bg-mint px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Selected Work</h2>
            <p className="text-body-text">
              A glimpse into some of the successful campaigns and platforms I've built for my clients.
            </p>
          </div>
          <a href="#" className="text-primary-teal font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Projects <ArrowRight size={20} />
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-dark-text/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <span className="text-white font-bold text-lg">View Case Study</span>
                </div>
              </div>
              <p className="text-primary-teal font-semibold text-sm mb-2 uppercase tracking-wider">{project.category}</p>
              <h3 className="text-xl font-bold">{project.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="section-padding bg-white px-4">
    <div className="max-w-7xl mx-auto">
      <div className="card-white flex flex-col lg:flex-row gap-16 p-8 md:p-16">
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Scale?</h2>
          <p className="text-lg text-body-text mb-10">
            Let's discuss your project and see how I can help you achieve your business goals. Fill out the form or reach out directly.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-bg-mint flex items-center justify-center">
                <Mail className="text-primary-teal" />
              </div>
              <div>
                <p className="text-xs text-body-text font-semibold uppercase tracking-wider">Email Me</p>
                <p className="text-lg font-bold text-dark-text">hello@digitalraju.com</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-bg-mint flex items-center justify-center">
                <Phone className="text-primary-teal" />
              </div>
              <div>
                <p className="text-xs text-body-text font-semibold uppercase tracking-wider">Call Me</p>
                <p className="text-lg font-bold text-dark-text">+91 98765 43210</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-text">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/20 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-text">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/20 outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-dark-text">Service Interested In</label>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/20 outline-none transition-all bg-white">
                <option>Web Development</option>
                <option>SEO Optimization</option>
                <option>Paid Advertising</option>
                <option>Google My Business</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-dark-text">Message</label>
              <textarea 
                rows={4} 
                placeholder="Tell me about your project..." 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/20 outline-none transition-all"
              ></textarea>
            </div>
            <button type="submit" className="btn-gradient w-full">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-dark-text text-white pt-20 pb-10 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <span className="text-2xl font-bold mb-6 block">Digital<span className="text-primary-teal">Raju</span></span>
          <p className="text-gray-400 max-w-sm mb-8">
            Empowering businesses with cutting-edge digital strategies and high-performance web solutions.
          </p>
          <div className="flex gap-4">
            {[Instagram, Linkedin, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary-teal transition-colors">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#services" className="hover:text-primary-teal transition-colors">Services</a></li>
            <li><a href="#about" className="hover:text-primary-teal transition-colors">About</a></li>
            <li><a href="#portfolio" className="hover:text-primary-teal transition-colors">Portfolio</a></li>
            <li><a href="#contact" className="hover:text-primary-teal transition-colors">Contact</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#" className="hover:text-primary-teal transition-colors">Web Development</a></li>
            <li><a href="#" className="hover:text-primary-teal transition-colors">SEO Audit</a></li>
            <li><a href="#" className="hover:text-primary-teal transition-colors">Meta Ads</a></li>
            <li><a href="#" className="hover:text-primary-teal transition-colors">GMB Management</a></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Digital Raju. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
