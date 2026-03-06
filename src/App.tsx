import { motion } from "motion/react";
import { Wrench, Car, Clock, CheckCircle, Phone, MapPin, Star, Menu, X, ArrowRight, Shield } from "lucide-react";
import { useState } from "react";

// Components
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Wrench className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900 tracking-tight">Mechanic<span className="text-indigo-600">Now</span></span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Services</a>
            <a href="#how-it-works" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">How it Works</a>
            <a href="#reviews" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Reviews</a>
            <a href="#contact" className="inline-flex items-center justify-center bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 active:scale-95">
              Book Now
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-indigo-600 p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-100 absolute w-full"
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a href="#services" className="block px-3 py-3 rounded-lg text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600">Services</a>
            <a href="#how-it-works" className="block px-3 py-3 rounded-lg text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600">How it Works</a>
            <a href="#reviews" className="block px-3 py-3 rounded-lg text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600">Reviews</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="block text-center w-full mt-4 bg-indigo-600 text-white px-5 py-3 rounded-xl font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-200">
              Book Appointment
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Available for same-day service
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight mb-6">
              Expert Car Repair, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Right in Your Driveway.</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              Skip the repair shop waiting room. Our certified mechanics come to your home or office to fix your car while you get on with your day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-1 flex items-center justify-center gap-2">
                Get a Free Quote <ArrowRight className="h-5 w-5" />
              </a>
              <button className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-semibold hover:bg-slate-50 transition-all hover:border-slate-300 flex items-center justify-center gap-2">
                <Phone className="h-5 w-5 text-slate-400" /> (787) 639-6678
              </button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-500" /> Certified Pros
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-500" /> 12-Month Warranty
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-500" /> Upfront Pricing
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-3xl blur-2xl opacity-20"></div>
            <img
              src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1000&auto=format&fit=crop"
              alt="Mechanic working on car"
              className="relative rounded-2xl shadow-2xl border border-white/20 w-full object-cover aspect-[4/3]"
              referrerPolicy="no-referrer"
            />

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 max-w-xs hidden sm:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-emerald-100 p-2 rounded-full">
                  <Shield className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Warranty Included</p>
                  <p className="font-bold text-slate-900">12 Months / 12k Miles</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ icon: Icon, title, description, price }: { icon: any, title: string, description: string, price: string }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
  >
    <div className="h-12 w-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 text-indigo-600">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-500 mb-4 leading-relaxed">{description}</p>
    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
      <span className="text-sm font-medium text-slate-400">Starting at</span>
      <span className="text-lg font-bold text-slate-900">{price}</span>
    </div>
  </motion.div>
);

const Services = () => {
  const services = [
    {
      icon: Wrench,
      title: "Oil Change & Filter",
      description: "Full synthetic or conventional oil change including new filter and multi-point inspection.",
      price: "$89"
    },
    {
      icon: Car,
      title: "Brake Services",
      description: "Brake pad replacement, rotor resurfacing or replacement, and fluid flush.",
      price: "$149"
    },
    {
      icon: Clock,
      title: "Battery Replacement",
      description: "Testing and replacement of car battery with disposal of the old one.",
      price: "$129"
    },
    {
      icon: CheckCircle,
      title: "Diagnostic",
      description: "Computerized engine diagnostic to identify check engine lights and other issues.",
      price: "$99"
    },
    {
      icon: Shield,
      title: "Pre-Purchase Inspection",
      description: "Comprehensive inspection of a used vehicle before you buy it.",
      price: "$199"
    },
    {
      icon: MapPin,
      title: "Starter & Alternator",
      description: "Diagnosis and replacement of starting and charging system components.",
      price: "$249"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Professional Services at Your Doorstep</h2>
          <p className="text-lg text-slate-600">We handle 85% of car repairs right in your driveway. No towing, no waiting rooms, no hassle.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index}>
              <ServiceCard {...service} />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors">
            View all services <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Get a Quote",
      description: "Tell us what's wrong or what service you need. We'll give you a transparent, upfront price instantly."
    },
    {
      number: "02",
      title: "Book an Appointment",
      description: "Choose a time and location that works for you. We come to your home or office, 7 days a week."
    },
    {
      number: "03",
      title: "Get Back on the Road",
      description: "Our mechanic arrives fully equipped to fix your car. You pay only after the work is done."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Car Repair Made Simple</h2>
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              We've reimagined the auto repair experience to be transparent, convenient, and customer-focused. No more mystery pricing or days without your car.
            </p>

            <div className="space-y-10">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center font-mono text-indigo-400 font-bold text-lg">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-indigo-600 blur-3xl opacity-20 rounded-full"></div>
            <img
              src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=1000&auto=format&fit=crop"
              alt="Mechanic checking engine"
              className="relative rounded-2xl shadow-2xl border border-slate-700 w-full"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section id="reviews" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Trusted by Thousands</h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
            </div>
            <span className="font-bold text-slate-900">4.9/5</span>
            <span className="text-slate-500">(2,000+ reviews)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Sarah Johnson",
              role: "Busy Mom",
              content: "Absolute lifesaver! My car wouldn't start and I had to pick up kids. They came within 2 hours and fixed the starter right in my driveway.",
              image: "https://randomuser.me/api/portraits/women/44.jpg"
            },
            {
              name: "Michael Chen",
              role: "Software Engineer",
              content: "The transparency is refreshing. The mechanic showed me exactly what was wrong and the price was exactly what was quoted online.",
              image: "https://randomuser.me/api/portraits/men/32.jpg"
            },
            {
              name: "Jessica Williams",
              role: "Real Estate Agent",
              content: "I use my car for work every day. Being able to get an oil change while I was showing a house saved me so much time. Highly recommend!",
              image: "https://randomuser.me/api/portraits/women/68.jpg"
            }
          ].map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">"{review.content}"</p>
              <div className="flex items-center gap-4">
                <img src={review.image} alt={review.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">{review.name}</p>
                  <p className="text-slate-400 text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Wrench className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">Mechanic<span className="text-indigo-500">Now</span></span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Modern mobile auto repair service bringing the shop to you. Licensed, insured, and certified mechanics.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Oil Change</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Brakes</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Diagnostics</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Battery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> (787) 639-6678</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Serving Greater Metro Area</li>
              <li className="flex items-center gap-2"><Clock className="h-4 w-4" /> Mon-Sun: 7am - 8pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">© 2025 MechanicNow. All rights reserved.</p>
          <div className="flex gap-4">
            {/* Social icons placeholders */}
            <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer">
              <span className="font-bold text-xs">FB</span>
            </div>
            <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer">
              <span className="font-bold text-xs">IG</span>
            </div>
            <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer">
              <span className="font-bold text-xs">TW</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-slate-50 skew-y-3 origin-top-left -z-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Ready to get back on the road?</h2>
            <p className="text-lg text-slate-600 mb-8">
              Fill out the form to request a quote or schedule an appointment. We'll get back to you within 15 minutes during business hours.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Call or Text Us</h3>
                  <p className="text-slate-600">(787) 639-6678</p>
                  <p className="text-sm text-slate-500">Mon-Sun: 7am - 8pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Service Area</h3>
                  <p className="text-slate-600">Greater Metro Area & Suburbs</p>
                  <p className="text-sm text-slate-500">We come to your home or office</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                  <input type="text" name="firstName" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                  <input type="text" name="lastName" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input type="email" name="email" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="john.doe@example.com" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                <input type="tel" name="phone" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="(787) 639-6678" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Year</label>
                  <input type="text" name="carYear" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="2018" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Make</label>
                  <input type="text" name="carMake" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Honda" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Model</label>
                  <input type="text" name="carModel" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" placeholder="Civic" />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <label className="block text-sm font-medium text-slate-700">Description of Issue</label>
                  <span className="text-xs text-slate-400">Max 500 characters</span>
                </div>
                <textarea name="description" maxLength={500} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all h-24 resize-none" placeholder="Describe the issue or service needed..."></textarea>
              </div>

              <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 mt-4">
                Get Your Free Quote
              </button>
              <p className="text-xs text-center text-slate-400 mt-4">
                We'll contact you shortly. No payment required until service is complete.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const MobileCTA = () => (
  <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-slate-200 md:hidden z-50 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)]">
    <a
      href="tel:17876396678"
      className="flex items-center justify-center w-full bg-green-500 text-white py-3.5 rounded-xl font-bold text-lg hover:bg-green-600 transition-colors shadow-lg shadow-green-200 active:scale-[0.98]"
    >
      <Phone className="h-6 w-6 mr-2 animate-bounce" />
      Call Now for Quote
    </a>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 pb-24 md:pb-0">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
}
