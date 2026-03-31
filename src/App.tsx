/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle2, 
  Droplets, 
  Scissors, 
  Trees, 
  Wind, 
  ArrowRight,
  Menu,
  X,
  PhoneCall
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

const SERVICES = [
  {
    title: "Hedge Trimming",
    description: "Professional trimming and shaping of hedges, including leylandii and overgrown bushes.",
    icon: <Scissors className="w-6 h-6" />,
    image: "https://picsum.photos/seed/hedge/800/600"
  },
  {
    title: "Lawn Care",
    description: "Regular grass cutting, lawn restoration, and weed control for a lush green garden.",
    icon: <Wind className="w-6 h-6" />,
    image: "https://picsum.photos/seed/lawn/800/600"
  },
  {
    title: "Power Washing",
    description: "Meticulous cleaning of roofs, external walls, and moss removal from driveways.",
    icon: <Droplets className="w-6 h-6" />,
    image: "https://picsum.photos/seed/powerwash/800/600"
  },
  {
    title: "Garden Clearance",
    description: "Tidying overgrown gardens, clearing weeds, and removing garden waste.",
    icon: <CheckCircle2 className="w-6 h-6" />,
    image: "https://picsum.photos/seed/clearance/800/600"
  },
  {
    title: "Tree Services",
    description: "Safe cutting and trimming of trees to keep your garden bright and safe.",
    icon: <Trees className="w-6 h-6" />,
    image: "https://picsum.photos/seed/trees/800/600"
  },
  {
    title: "Landscaping",
    description: "Complete garden transformations, flower bed digging, and spring-ready prep.",
    icon: <Star className="w-6 h-6" />,
    image: "https://picsum.photos/seed/landscaping/800/600"
  }
];

const REVIEWS = [
  {
    name: "Padraig Barrett",
    text: "Patrick did a fantastic job trimming leylandii hedges in my garden. Easy to deal with, professional, very pleasant and a solid and tidy worker.",
    rating: 5,
    date: "7 months ago"
  },
  {
    name: "Avril Farrell",
    text: "Patrick & Eddie did a fantastic job - tidying the garden, clearing the weeds, cutting the hedges and ivy back. It's like a new garden!",
    rating: 5,
    date: "2 years ago"
  },
  {
    name: "Sonia Naisby",
    text: "Called to get my house power washed (roof & external walls) and to remove moss from tarmac. They did a fantastic job and were very meticulous.",
    rating: 5,
    date: "4 years ago"
  },
  {
    name: "Trudi Woods",
    text: "Pat and Eddie were so professional. They came and tidied my garden, cut back hedges and cut my overgrown lawn. Arrived when they said they would.",
    rating: 5,
    date: "3 years ago"
  }
];

const HOURS = [
  { day: "Tuesday", time: "9 am – 6 pm" },
  { day: "Wednesday", time: "9 am – 6 pm" },
  { day: "Thursday", time: "9 am – 6 pm" },
  { day: "Friday", time: "9 am – 6 pm" },
  { day: "Saturday", time: "9 am – 6 pm" },
  { day: "Monday", time: "9 am – 6 pm" },
  { day: "Sunday", time: "Closed" }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF7] text-stone-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white">
              <Trees className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight">P&E Maintenance</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-widest">
            <button onClick={() => scrollToSection('services')} className="hover:text-emerald-600 transition-colors">Services</button>
            <button onClick={() => scrollToSection('reviews')} className="hover:text-emerald-600 transition-colors">Reviews</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-emerald-600 transition-colors">Contact</button>
            <a href="tel:0894148743" className="bg-emerald-600 text-white px-6 py-2.5 rounded-full hover:bg-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-emerald-200">
              <PhoneCall className="w-4 h-4" />
              089 414 8743
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-2xl font-bold">
              <button onClick={() => scrollToSection('services')} className="text-left border-b border-stone-100 pb-4">Services</button>
              <button onClick={() => scrollToSection('reviews')} className="text-left border-b border-stone-100 pb-4">Reviews</button>
              <button onClick={() => scrollToSection('contact')} className="text-left border-b border-stone-100 pb-4">Contact</button>
              <a href="tel:0894148743" className="flex items-center gap-4 text-emerald-600">
                <PhoneCall className="w-8 h-8" />
                089 414 8743
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <Star className="w-4 h-4 fill-emerald-700" />
              <span>5.0 Rated on Google (35+ Reviews)</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-8 tracking-tight">
              Expert Garden <br />
              <span className="text-emerald-600 italic font-serif">Maintenance</span> in Galway
            </h1>
            <p className="text-lg text-stone-600 mb-10 max-w-lg leading-relaxed">
              Hi everyone, P&E Maintenance here! Get your garden spring-ready and get rid of the winter grime. We cover all types of landscaping, pressure washing, and much more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:0894148743" className="bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-200">
                <PhoneCall className="w-5 h-5" />
                Book Free Quotation
              </a>
              <button onClick={() => scrollToSection('services')} className="bg-white border border-stone-200 text-stone-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-stone-50 transition-all flex items-center justify-center gap-2">
                View Services
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1558904541-efa8c1965f1e?auto=format&fit=crop&q=80&w=1000" 
                alt="Beautiful Garden" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-stone-100 max-w-[200px]">
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-sm font-medium leading-tight">"Patrick did a fantastic job... tidy worker. Very happy to recommend."</p>
              <p className="text-xs text-stone-400 mt-2">— Padraig Barrett</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats / Trust Bar */}
      <section className="py-12 bg-stone-50 border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between gap-8 md:gap-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <CheckCircle2 className="text-emerald-600" />
            </div>
            <div>
              <p className="font-bold text-xl">100%</p>
              <p className="text-sm text-stone-500 uppercase tracking-wider">Satisfaction</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <MapPin className="text-emerald-600" />
            </div>
            <div>
              <p className="font-bold text-xl">Galway</p>
              <p className="text-sm text-stone-500 uppercase tracking-wider">Areas Served</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <Clock className="text-emerald-600" />
            </div>
            <div>
              <p className="font-bold text-xl">Punctual</p>
              <p className="text-sm text-stone-500 uppercase tracking-wider">Reliable Service</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <Star className="text-emerald-600" />
            </div>
            <div>
              <p className="font-bold text-xl">5.0 Star</p>
              <p className="text-sm text-stone-500 uppercase tracking-wider">Google Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-600 mb-4">What We Do</h2>
            <p className="text-4xl lg:text-5xl font-bold tracking-tight">Comprehensive Garden Services</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-sm">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 lg:py-32 bg-emerald-900 text-white overflow-hidden relative">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800 rounded-full blur-[120px] opacity-50 -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-800 rounded-full blur-[120px] opacity-50 -ml-48 -mb-48"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-20">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-400 mb-4">Testimonials</h2>
              <p className="text-4xl lg:text-5xl font-bold tracking-tight">What Our Clients Say</p>
            </div>
            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
              <div className="text-3xl font-bold">5.0</div>
              <div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-xs text-emerald-200 uppercase tracking-widest mt-1">35 Google Reviews</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {REVIEWS.map((review, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm p-10 rounded-[2.5rem] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-xl italic font-serif leading-relaxed mb-8 opacity-90">"{review.text}"</p>
                </div>
                <div className="flex justify-between items-center pt-6 border-t border-white/10">
                  <span className="font-bold text-lg">{review.name}</span>
                  <span className="text-sm text-emerald-300">{review.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <a 
              href="https://www.google.com/search?q=P%26Emaintenance+gardener+Galway" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-emerald-400 hover:text-white transition-colors font-bold uppercase tracking-widest text-sm"
            >
              View All Google Reviews
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact & Info Section */}
      <section id="contact" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-600 mb-4">Get In Touch</h2>
              <p className="text-4xl lg:text-5xl font-bold tracking-tight mb-8">Ready to transform your garden?</p>
              <p className="text-stone-600 text-lg mb-12 leading-relaxed">
                Contact us today for a free, no-obligation quotation. We pride ourselves on being punctual, efficient, and professional.
              </p>

              <div className="space-y-8">
                <a href="tel:0894148743" className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                    <Phone className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-400 uppercase tracking-widest mb-1">Call Us Directly</p>
                    <p className="text-2xl font-bold">089 414 8743</p>
                  </div>
                </a>

                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-400 uppercase tracking-widest mb-1">Areas Served</p>
                    <p className="text-2xl font-bold">Galway & Surrounding Areas</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-stone-50 p-10 lg:p-12 rounded-[3rem] border border-stone-100">
              <div className="flex items-center gap-4 mb-10">
                <Clock className="text-emerald-600 w-6 h-6" />
                <h3 className="text-2xl font-bold">Opening Hours</h3>
              </div>
              <div className="space-y-4">
                {HOURS.map((item, index) => (
                  <div key={index} className="flex justify-between items-center pb-4 border-b border-stone-200 last:border-0 last:pb-0">
                    <span className={`font-medium ${item.day === 'Sunday' ? 'text-stone-400' : 'text-stone-900'}`}>{item.day}</span>
                    <span className={`font-bold ${item.day === 'Sunday' ? 'text-stone-400' : 'text-emerald-700'}`}>{item.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 p-6 bg-emerald-600 rounded-2xl text-white">
                <p className="font-bold mb-2">Great Year-Round Offers!</p>
                <p className="text-sm opacity-90">Don't hesitate to pick up the phone to book your free quotation today.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white">
              <Trees className="w-4 h-4" />
            </div>
            <span className="font-bold text-lg tracking-tight">P&E Maintenance</span>
          </div>
          <p className="text-stone-400 text-sm">
            © {new Date().getFullYear()} P&E Maintenance Gardener Galway. All rights reserved.
          </p>
          <div className="flex gap-6 text-stone-400 text-sm uppercase tracking-widest font-bold">
            <button onClick={() => scrollToSection('services')} className="hover:text-emerald-600 transition-colors">Services</button>
            <button onClick={() => scrollToSection('reviews')} className="hover:text-emerald-600 transition-colors">Reviews</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-emerald-600 transition-colors">Contact</button>
          </div>
        </div>
      </footer>

      {/* Floating Mobile Call Button */}
      <motion.a 
        href="tel:0894148743"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl z-50 md:hidden"
      >
        <PhoneCall className="w-8 h-8" />
      </motion.a>
    </div>
  );
}
