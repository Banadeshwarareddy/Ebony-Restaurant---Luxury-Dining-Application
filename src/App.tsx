import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, ArrowRight, Clock, Star, Quote, Utensils, ChefHat, GlassWater, MessageCircle, X } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const restaurantName = "Ebony Restaurant";
  const address = "13th Floor, Ebony, Tower-B, 84, Mahatma Gandhi Rd, Haridevpur, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560001";
  const phone = "080 4178 3344";
  const whatsapp = "+91 11111 11111"; 
  const hours = "12:30 PM - 3:30 PM | 7:00 PM - 11:30 PM";

  const dishes = [
    {
      name: "Arcot Mutton Chops",
      description: "Slow-cooked to perfection with a secret blend of regional southern spices.",
      image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Kakori Kebab",
      description: "Melt-in-the-mouth Awadhi kebabs delicately flavored with saffron and rose.",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Prawn Ghee Roast",
      description: "A coastal delicacy featuring fresh prawns roasted in rich ghee and fiery Byadgi chilies.",
      image: "https://images.unsplash.com/photo-1559715745-e1b33a271c8f?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Classic Pad Thai",
      description: "A vibrant and balanced harmony of sweet, sour, and savory wok-tossed flavors.",
      image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const features = [
    {
      icon: <ChefHat className="w-6 h-6 text-amber-500" />,
      title: "Masterful Craft",
      desc: "Authentic recipes crafted by expert chefs using time-honored techniques."
    },
    {
      icon: <MapPin className="w-6 h-6 text-amber-500" />,
      title: "Panoramic Views",
      desc: "Dine on our 13th-floor terrace with breathtaking views of the Bengaluru skyline."
    },
    {
      icon: <Utensils className="w-6 h-6 text-amber-500" />,
      title: "Premium Ingredients",
      desc: "We source only the finest, freshest ingredients for an uncompromised experience."
    },
    {
      icon: <GlassWater className="w-6 h-6 text-amber-500" />,
      title: "Curated Pairings",
      desc: "An extensive selection of fine wines and artisanal cocktails to complement your meal."
    }
  ];

  const testimonials = [
    {
      text: "An unforgettable evening. The food was spectacular, but the view of the city lights from the terrace made it truly magical.",
      author: "Priya S."
    },
    {
      text: "The Arcot Mutton Chops are the best I've had in Bengaluru. Excellent service and a wonderfully curated atmosphere.",
      author: "Rahul M."
    },
    {
      text: "A perfect spot for our anniversary. The staff went above and beyond to make us feel special and pampered.",
      author: "Anjali D."
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-amber-500/30">
      {/* Navbar */}
      <nav className="fixed w-full z-50 top-0 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-2xl text-white tracking-wider"
          >
            EBONY
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide"
          >
            <a href="#about" className="hover:text-amber-500 transition-colors">About</a>
            <a href="#menu" className="hover:text-amber-500 transition-colors">Menu</a>
            <a href="#visit" className="hover:text-amber-500 transition-colors">Visit</a>
            <a 
              href="#reservations" 
              className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2.5 rounded-none transition-colors"
            >
              Reserve a Table
            </a>
          </motion.div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=2000" 
            alt="Restaurant Atmosphere" 
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/30" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-6"
          >
            <div className="text-amber-500 tracking-[0.2em] text-sm md:text-base font-medium uppercase mb-4">
              Fine Pan-Indian & Asian Cuisine
            </div>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1]">
              Elevated Dining <br />
              <span className="italic text-zinc-400">Above the Clouds</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 font-light max-w-2xl mx-auto mt-8 mb-12">
              Experience unparalleled gastronomy with breathtaking views of the Bengaluru skyline from our iconic 13th-floor terrace.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <a 
                href="#reservations" 
                className="w-full sm:w-auto inline-flex items-center justify-center bg-amber-600 text-white px-8 py-4 font-medium tracking-wide hover:bg-amber-500 transition-colors"
              >
                Book a Table
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
              <a 
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 font-medium tracking-wide border border-white/20 hover:border-white/50 text-white transition-all"
              >
                <Phone className="w-4 h-4 mr-2" />
                {phone}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] md:aspect-square"
          >
            <img 
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1200" 
              alt="Culinary preparation" 
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-zinc-900 border border-white/10 hidden md:flex flex-col items-center justify-center p-6 text-center">
              <span className="font-serif text-4xl text-amber-500 mb-2">30+</span>
              <span className="text-sm tracking-widest uppercase text-zinc-400">Years of<br/>Excellence</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-white">A Legacy of Taste & Elegance</h2>
            <div className="h-px w-24 bg-amber-600" />
            <div className="space-y-6 text-zinc-400 font-light text-lg leading-relaxed">
              <p>
                Since 1993, Ebony has been a landmark in Bengaluru's culinary landscape. We blend authentic recipes with contemporary presentation, offering a dining experience that is both nostalgic and innovative.
              </p>
              <p>
                Whether you are enjoying our famous Kakori Kebabs or a vibrant Pad Thai, our commitment to quality ingredients, masterful technique, and impeccable service ensures every visit is memorable.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section id="menu" className="py-24 px-6 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Signature Curations</h2>
            <div className="h-px w-24 bg-amber-600 mx-auto" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {dishes.map((dish, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-6">
                  <img 
                    src={dish.image} 
                    alt={dish.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
                </div>
                <h3 className="font-serif text-2xl text-white mb-3">{dish.name}</h3>
                <p className="text-zinc-400 font-light leading-relaxed">{dish.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="inline-flex items-center justify-center border border-amber-600/50 hover:border-amber-500 text-amber-500 hover:text-white px-8 py-4 font-medium tracking-wide transition-colors"
            >
              View Full Menu
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center space-y-4"
              >
                <div className="w-16 h-16 mx-auto bg-zinc-900 border border-white/5 rounded-full flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl text-white">{feature.title}</h3>
                <p className="text-zinc-400 font-light">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-2 px-2 bg-zinc-950">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=800",
            "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=800"
          ].map((src, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="aspect-square overflow-hidden"
            >
              <img src={src} alt="Gallery" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Guest Experiences</h2>
            <div className="h-px w-24 bg-amber-600 mx-auto" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((test, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-zinc-950 p-10 border border-white/5 relative"
              >
                <Quote className="w-10 h-10 text-zinc-800 absolute top-6 right-6" />
                <div className="flex text-amber-500 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-zinc-300 font-light italic leading-relaxed mb-8">"{test.text}"</p>
                <p className="font-medium tracking-wide uppercase text-sm text-zinc-500">{test.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservations & Contact */}
      <section id="reservations" className="py-24 md:py-32 px-6 border-y border-white/5">
        <div className="max-w-5xl mx-auto bg-zinc-900 border border-white/10 p-8 md:p-16">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="font-serif text-4xl text-white mb-6">Reserve Your Table</h2>
              <p className="text-zinc-400 font-light mb-10">
                Join us for an unforgettable dining experience. We recommend booking in advance, especially for our terrace seating.
              </p>
              
              <div className="space-y-6 text-zinc-300">
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-white mb-1">Opening Hours</h4>
                    <p className="font-light text-zinc-400">Lunch: 12:30 PM - 3:30 PM</p>
                    <p className="font-light text-zinc-400">Dinner: 7:00 PM - 11:30 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-white mb-1">Location</h4>
                    <p className="font-light text-zinc-400 leading-relaxed">
                      13th Floor, Ebony, Tower-B, 84<br />
                      Mahatma Gandhi Rd, Ashok Nagar<br />
                      Bengaluru, Karnataka 560001
                    </p>
                  </div>
                </div>

                <div className="mt-8 h-48 w-full border border-white/10 relative overflow-hidden">
                  <iframe 
                    title="Restaurant Location"
                    src={`https://www.google.com/maps/embed/v1/place?q=${encodeURIComponent(address)}&key=YOUR_API_KEY`}
                    className="absolute inset-0 w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                    loading="lazy"
                  ></iframe>
                  {/* Note: In production you would need an actual API key, or use a generic maps iframe link */}
                  <iframe 
                    title="Generic Location"
                    src="https://maps.google.com/maps?q=Ebony%20Restaurant,%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="absolute inset-0 w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col justify-center space-y-6">
              <div className="bg-zinc-950 border border-white/10 p-8 space-y-6">
                <h3 className="font-serif text-2xl text-white mb-6">Contact Us</h3>
                <a 
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="group flex items-center justify-between bg-zinc-900 border border-white/5 p-6 hover:border-amber-500/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-amber-500" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-zinc-500 font-medium mb-1">Call Us</p>
                      <p className="text-lg text-white group-hover:text-amber-500 transition-colors">{phone}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
                </a>

                <a 
                  href={`https://wa.me/${whatsapp.replace(/\s+/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between bg-zinc-900 border border-white/5 p-6 hover:border-[#25D366]/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-[#25D366]" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-zinc-500 font-medium mb-1">WhatsApp</p>
                      <p className="text-lg text-white group-hover:text-[#25D366] transition-colors">Message Us</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-[#25D366] group-hover:translate-x-1 transition-all" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black text-center md:text-left">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-xl text-white tracking-widest">
            EBONY
          </div>
          <div className="text-sm text-zinc-600 font-light">
            &copy; {new Date().getFullYear()} {restaurantName}. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Full Menu Modal */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="bg-zinc-950 border border-white/10 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-zinc-950/90 backdrop-blur border-b border-white/10 p-6 flex items-center justify-between z-10">
                <h2 className="font-serif text-3xl text-white">Full Menu</h2>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-8 md:p-12 space-y-16">
                {[
                  {
                    category: "Starters & Appetizers",
                    items: [
                      { name: "Kakori Kebab", price: "₹850", desc: "Melt-in-the-mouth Awadhi kebabs delicately flavored with saffron and rose." },
                      { name: "Prawn Ghee Roast", price: "₹950", desc: "Coastal delicacy featuring fresh prawns roasted in rich ghee and fiery Byadgi chilies." },
                      { name: "Truffle Mushroom Galouti", price: "₹750", desc: "Vegetarian delicacy infused with truffle oil, served on mini parathas." }
                    ]
                  },
                  {
                    category: "Main Course",
                    items: [
                      { name: "Arcot Mutton Chops", price: "₹1150", desc: "Slow-cooked to perfection with a secret blend of regional southern spices." },
                      { name: "Classic Pad Thai", price: "₹850", desc: "Vibrant and balanced harmony of sweet, sour, and savory wok-tossed flavors." },
                      { name: "Nalli Nihari", price: "₹1200", desc: "Slow-cooked lamb shank stew, rich in spices and flavor." },
                      { name: "Alleppey Fish Curry", price: "₹1050", desc: "Raw mango infused coconut milk curry from the backwaters of Kerala." }
                    ]
                  },
                  {
                    category: "Desserts",
                    items: [
                      { name: "Filter Coffee Tiramisu", price: "₹550", desc: "Italian classic reimagined with South Indian filter coffee." },
                      { name: "Elaneer Payasam", price: "₹450", desc: "Tender coconut pudding, a coastal sweet delicacy." }
                    ]
                  }
                ].map((section, idx) => (
                  <div key={idx}>
                    <h3 className="font-serif text-2xl text-amber-500 mb-8 pb-4 border-b border-white/10">{section.category}</h3>
                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                      {section.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="group">
                          <div className="flex justify-between items-baseline mb-2">
                            <h4 className="text-lg text-white group-hover:text-amber-500 transition-colors">{item.name}</h4>
                            <div className="text-zinc-500 font-mono text-sm ml-4 border-b border-dotted border-zinc-700 flex-grow mx-4 relative top-[-4px]"></div>
                            <span className="text-amber-600 font-medium">{item.price}</span>
                          </div>
                          <p className="text-zinc-400 font-light text-sm pr-8">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
