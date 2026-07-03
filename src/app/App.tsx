import { useState, useEffect, useRef } from "react";
import {
  Leaf, Star, Clock, MapPin, Phone, Mail, Car, Users, Wind, Building2,
  ChevronDown, ChevronUp, Instagram, Facebook, Twitter, Youtube,
  Award, Shield, Heart, Utensils, Flame, Sprout, ArrowRight, Menu, X,
  ChevronLeft, ChevronRight
} from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";

// ─── Image URLs ───────────────────────────────────────────────────────────────
const IMG = {
  hero: "https://images.unsplash.com/photo-1734330932655-e6f3e7aff297?w=1800&h=1000&fit=crop&auto=format",
  interior1: "https://images.unsplash.com/photo-1666032119084-82351976a922?w=900&h=700&fit=crop&auto=format",
  interior2: "https://images.unsplash.com/photo-1679312061521-d7d619a8cfb7?w=800&h=1000&fit=crop&auto=format",
  interior3: "https://images.unsplash.com/photo-1502920764203-b859c2384716?w=800&h=600&fit=crop&auto=format",
  interior4: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800&h=600&fit=crop&auto=format",
  interior5: "https://images.unsplash.com/photo-1651842462716-9829733957b6?w=800&h=1000&fit=crop&auto=format",
  dish1: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=500&fit=crop&auto=format",
  dish2: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&h=500&fit=crop&auto=format",
  dish3: "https://images.unsplash.com/photo-1589778655375-3e622a9fc91c?w=600&h=500&fit=crop&auto=format",
  dish4: "https://images.unsplash.com/photo-1775717425784-e22e9af6524c?w=600&h=500&fit=crop&auto=format",
  dish5: "https://images.unsplash.com/photo-1606471191009-63994c53433b?w=600&h=500&fit=crop&auto=format",
  dish6: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&h=500&fit=crop&auto=format",
  sweets: "https://images.unsplash.com/photo-1758910536889-43ce7b3199fd?w=600&h=500&fit=crop&auto=format",
  food1: "https://images.unsplash.com/photo-1734330931856-77cdf1b5bba9?w=700&h=700&fit=crop&auto=format",
  food2: "https://images.unsplash.com/photo-1768849352399-86a2fdbe226a?w=700&h=500&fit=crop&auto=format",
  food3: "https://images.unsplash.com/photo-1761315631508-eb81f826e6c3?w=500&h=700&fit=crop&auto=format",
  food4: "https://images.unsplash.com/photo-1777576507185-07fcd1d7a29c?w=700&h=500&fit=crop&auto=format",
};

// ─── Types ────────────────────────────────────────────────────────────────────
interface Dish { img: string; name: string; desc: string; tag: string; chef?: boolean; }
interface Review { name: string; location: string; text: string; rating: number; avatar: string; }

const dishes: Dish[] = [
  { img: IMG.dish1, name: "Dal Makhani", desc: "Slow-cooked black lentils simmered overnight with cream and aromatic spices.", tag: "North Indian", chef: true },
  { img: IMG.dish2, name: "Paneer Handi", desc: "Cottage cheese cubes in velvety tomato-cashew gravy with kasoori methi.", tag: "North Indian", chef: true },
  { img: IMG.dish3, name: "Rajasthani Thali", desc: "Royal platter with seven curries, breads, rice, and traditional accompaniments.", tag: "Heritage", chef: false },
  { img: IMG.dish4, name: "Veggie Delight Bowl", desc: "Roasted seasonal vegetables with cashew crumble and herb-infused sauces.", tag: "Contemporary", chef: true },
  { img: IMG.sweets, name: "Mithai Platter", desc: "House-made sweets — gulab jamun, rasgulla, and seasonal barfi selections.", tag: "Dessert", chef: false },
  { img: IMG.dish5, name: "Masala Dosa", desc: "Crisp golden crepe filled with spiced potato, served with three chutneys.", tag: "South Indian", chef: false },
];

const reviews: Review[] = [
  { name: "Priya Sharma", location: "Mumbai", text: "The finest vegetarian dining I have ever experienced. The Dal Makhani brought tears to my eyes — just like my grandmother used to make, but elevated to an art form.", rating: 5, avatar: "PS" },
  { name: "Rajan Mehta", location: "Delhi", text: "We celebrated our anniversary here and the service was impeccable. The Rajasthani Thali is a culinary journey through centuries of royal tradition.", rating: 5, avatar: "RM" },
  { name: "Ananya Iyer", location: "Bengaluru", text: "Authentic, fresh, and beautifully presented. The ambience is sophisticated yet warm. This is where vegetarian food earns its place among the finest cuisines.", rating: 5, avatar: "AI" },
  { name: "Vikram Nair", location: "Chennai", text: "Twenty-five years of excellence shows in every dish. The flavors are consistent, the service is attentive, and the atmosphere makes every meal feel like an occasion.", rating: 5, avatar: "VN" },
];

const faqs = [
  { q: "Do you serve Jain food?", a: "Yes, we offer a dedicated Jain menu with all dishes prepared without root vegetables and using strictly pure ingredients. Please inform our staff at the time of reservation." },
  { q: "Do you take reservations?", a: "We strongly recommend reservations, especially for weekends and festive seasons. You can book through our website, phone, or via the Book a Table form above." },
  { q: "Do you provide catering services?", a: "Yes, we provide premium catering for weddings, corporate events, and private gatherings. Our catering team will work with you to create a bespoke menu." },
  { q: "Is parking available?", a: "We offer complimentary valet parking for all our guests. A dedicated parking area is also available adjacent to the restaurant." },
  { q: "Do you accommodate large groups and private dining?", a: "We have a private banquet hall that seats up to 120 guests, ideal for family celebrations, corporate lunches, and exclusive private events." },
];

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["Home", "About", "Specialities", "Gallery", "Reviews", "Location", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      }`}
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#0F5132" }}>
            <Leaf size={18} className="text-white" />
          </div>
          <div>
            <div className="leading-none font-bold text-lg" style={{ fontFamily: "'Raleway', sans-serif", color: scrolled ? "#0F5132" : "#FFFDF8" }}>
              Annapoorna
            </div>
            <div className="text-[9px] tracking-[0.2em] uppercase" style={{ color: scrolled ? "#D4A017" : "#D4A017" }}>
              Since 1998
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-7">
          {links.map(l => (
            <a
              key={l}
              href={l === "Home" ? "#" : `#${l.toLowerCase()}`}
              className="text-sm font-medium tracking-wide transition-colors duration-200 hover:text-amber-500"
              style={{ color: scrolled ? "#1B1B1B" : "rgba(255,253,248,0.88)" }}
            >
              {l}
            </a>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#reservation"
            className="px-5 py-2.5 text-sm font-semibold rounded-full text-white transition-all duration-300 hover:shadow-lg hover:scale-105"
            style={{ background: "#0F5132" }}
          >
            Book Table
          </a>
          <a
            href="#order"
            className="px-5 py-2.5 text-sm font-semibold rounded-full border-2 transition-all duration-300 hover:scale-105"
            style={{ borderColor: scrolled ? "#0F5132" : "#FFFDF8", color: scrolled ? "#0F5132" : "#FFFDF8" }}
          >
            Order Food
          </a>
        </div>

        {/* Mobile menu */}
        <button onClick={() => setOpen(!open)} className="lg:hidden" style={{ color: scrolled ? "#1B1B1B" : "#FFFDF8" }}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-white border-t mt-1 px-6 py-6 flex flex-col gap-4" style={{ borderColor: "#EFE9DD" }}>
          {links.map(l => (
            <a key={l} href={l === "Home" ? "#" : `#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-base font-medium" style={{ color: "#1B1B1B" }}>{l}</a>
          ))}
          <div className="flex gap-3 pt-2">
            <a href="#reservation" className="flex-1 text-center py-2.5 text-sm font-semibold rounded-full text-white" style={{ background: "#0F5132" }}>Book Table</a>
            <a href="#order" className="flex-1 text-center py-2.5 text-sm font-semibold rounded-full border-2" style={{ borderColor: "#0F5132", color: "#0F5132" }}>Order Food</a>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative h-screen min-h-[680px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-stone-800"
        style={{
          backgroundImage: `url(${IMG.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,40,25,0.72) 0%, rgba(10,40,25,0.55) 50%, rgba(10,40,25,0.8) 100%)" }} />

      {/* Floating accent orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full opacity-10 blur-3xl" style={{ background: "#D4A017" }} />
      <div className="absolute bottom-1/3 right-1/4 w-56 h-56 rounded-full opacity-10 blur-3xl" style={{ background: "#4CAF50" }} />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border text-xs tracking-[0.2em] uppercase font-medium" style={{ borderColor: "#D4A017", color: "#D4A017", background: "rgba(212,160,23,0.08)" }}>
          <Leaf size={12} />
          100% Pure Vegetarian
        </div>

        <h1
          className="text-5xl md:text-7xl font-extrabold text-white leading-[1.05] mb-6 tracking-tight"
          style={{ fontFamily: "'Raleway', sans-serif" }}
        >
          Experience the Finest<br />
          <span style={{ color: "#D4A017" }}>Vegetarian Dining</span>
        </h1>

        <p className="text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed" style={{ color: "rgba(255,253,248,0.8)", fontFamily: "'Poppins', sans-serif" }}>
          Fresh ingredients, authentic flavors, unforgettable memories.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#reservation"
            className="group flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-base transition-all duration-300 hover:shadow-2xl hover:scale-105"
            style={{ background: "#0F5132", fontFamily: "'Poppins', sans-serif" }}
          >
            Book a Table
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://swiggy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full font-semibold text-base border-2 text-white transition-all duration-300 hover:bg-white/10"
            style={{ borderColor: "rgba(255,253,248,0.5)", fontFamily: "'Poppins', sans-serif" }}
          >
            Order on Swiggy
          </a>
          <a
            href="https://zomato.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full font-semibold text-base border-2 text-white transition-all duration-300 hover:bg-white/10"
            style={{ borderColor: "rgba(255,253,248,0.5)", fontFamily: "'Poppins', sans-serif" }}
          >
            Order on Zomato
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs tracking-[0.2em] uppercase" style={{ color: "rgba(255,253,248,0.5)", fontFamily: "'Poppins', sans-serif" }}>Scroll</span>
        <ChevronDown size={20} style={{ color: "rgba(255,253,248,0.5)" }} />
      </div>
    </section>
  );
}

// ─── Trust Section ────────────────────────────────────────────────────────────
function TrustSection() {
  const stats = [
    {
      icon: <Star size={20} style={{ color: "#0F5132" }} />,
      label: "Rating",
      display: (
        <div className="flex gap-0.5 justify-center">
          {[1,2,3,4,5].map(n => <Star key={n} size={20} fill="#D4A017" stroke="none" />)}
        </div>
      ),
    },
    {
      icon: <Users size={20} style={{ color: "#0F5132" }} />,
      label: "Happy Customers",
      display: (
        <div className="flex items-baseline gap-0.5 justify-center">
          <span className="text-4xl font-black tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#0F5132" }}>50K</span>
          <span className="text-xl font-bold" style={{ fontFamily: "'Raleway', sans-serif", color: "#D4A017" }}>+</span>
        </div>
      ),
    },
    {
      icon: <Clock size={20} style={{ color: "#0F5132" }} />,
      label: "Years of Excellence",
      display: (
        <div className="flex items-baseline gap-0.5 justify-center">
          <span className="text-4xl font-black tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#0F5132" }}>25</span>
          <span className="text-sm font-bold ml-1" style={{ fontFamily: "'Raleway', sans-serif", color: "#D4A017" }}>Yrs</span>
        </div>
      ),
    },
    {
      icon: <Leaf size={20} style={{ color: "#0F5132" }} />,
      label: "Pure Vegetarian",
      display: (
        <div className="flex items-baseline gap-0.5 justify-center">
          <span className="text-4xl font-black tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#0F5132" }}>100</span>
          <span className="text-xl font-bold" style={{ fontFamily: "'Raleway', sans-serif", color: "#D4A017" }}>%</span>
        </div>
      ),
    },
    {
      icon: <Shield size={20} style={{ color: "#0F5132" }} />,
      label: "Hygienic Kitchen",
      display: (
        <div className="flex items-baseline gap-0.5 justify-center">
          <span className="text-2xl font-black tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#0F5132" }}>FSSAI</span>
        </div>
      ),
    },
    {
      icon: <Award size={20} style={{ color: "#0F5132" }} />,
      label: "Awards Won",
      display: (
        <div className="flex items-baseline gap-0.5 justify-center">
          <span className="text-4xl font-black tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#0F5132" }}>15</span>
          <span className="text-sm font-bold ml-1" style={{ fontFamily: "'Raleway', sans-serif", color: "#D4A017" }}>Awards</span>
        </div>
      ),
    },
  ];

  return (
    <section className="py-14 border-b" style={{ background: "#FFFDF8", borderColor: "#EFE9DD" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x" style={{ borderColor: "#EFE9DD" }}>
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-2 px-6 py-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-1" style={{ background: "#F5F0E8" }}>
                {s.icon}
              </div>
              {s.display}
              <div className="text-[11px] font-semibold tracking-[0.12em] uppercase mt-0.5" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Signature Dishes ─────────────────────────────────────────────────────────
function SignatureDishes() {
  return (
    <section id="specialities" className="py-24" style={{ background: "#FFFDF8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: "#D4A017", fontFamily: "'Poppins', sans-serif" }}>
            <Utensils size={12} />
            Chef Curated
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>
            Signature Dishes
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>
            Each dish crafted with seasonal ingredients, traditional methods, and generations of culinary wisdom.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {dishes.map((dish, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl overflow-hidden border transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
              style={{ borderColor: "#EFE9DD" }}
            >
              <div className="relative overflow-hidden h-56 bg-stone-100">
                <img
                  src={dish.img}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/90 backdrop-blur-sm" style={{ color: "#0F5132" }}>
                    <Leaf size={9} style={{ color: "#4CAF50" }} /> VEG
                  </span>
                  {dish.chef && (
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold text-white" style={{ background: "#D4A017" }}>
                      <Star size={9} /> Chef&apos;s Pick
                    </span>
                  )}
                </div>
              </div>
              <div className="p-5">
                <div className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-1.5" style={{ color: "#D4A017", fontFamily: "'Poppins', sans-serif" }}>{dish.tag}</div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>{dish.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>{dish.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────
function WhyChooseUs() {
  const reasons = [
    { icon: <Sprout size={20} />, title: "Fresh Ingredients", desc: "Sourced daily from certified organic farms." },
    { icon: <Heart size={20} />, title: "Traditional Recipes", desc: "Authentic recipes passed through five generations." },
    { icon: <Flame size={20} />, title: "Expert Chefs", desc: "Award-winning culinary team with 20+ years each." },
    { icon: <Users size={20} />, title: "Family Friendly", desc: "Warm spaces designed for every generation." },
    { icon: <Award size={20} />, title: "Premium Dining", desc: "A refined experience in every detail." },
    { icon: <Shield size={20} />, title: "Organic Vegetables", desc: "FSSAI-certified, 100% organic produce." },
  ];

  return (
    <section id="about" className="py-24" style={{ background: "#F5F0E8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="rounded-2xl overflow-hidden h-[520px] bg-stone-200">
              <img src={IMG.interior1} alt="Annapoorna restaurant interior" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 rounded-2xl overflow-hidden w-48 h-48 border-4 border-white shadow-xl bg-stone-200 hidden md:block">
              <img src={IMG.interior3} alt="Restaurant chandelier" className="w-full h-full object-cover" />
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 mb-4 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: "#D4A017", fontFamily: "'Poppins', sans-serif" }}>
              <Leaf size={12} />
              Our Commitment
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight leading-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>
              Why Families<br />Choose Annapoorna
            </h2>
            <p className="text-base mb-10 leading-relaxed" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>
              For twenty-five years, we have been the destination for those who believe that vegetarian food deserves the highest culinary respect.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {reasons.map((r, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#0F5132", color: "#D4A017" }}>
                    {r.icon}
                  </div>
                  <div>
                    <div className="font-bold text-sm mb-0.5" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>{r.title}</div>
                    <div className="text-xs leading-relaxed" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>{r.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Restaurant Story / Timeline ───────────────────────────────────────────────
function RestaurantStory() {
  const milestones = [
    { year: "1998", title: "Founded in Mumbai", desc: "Shri Ramesh Agarwal opened Annapoorna with a 40-seat dining room and a menu of 18 dishes." },
    { year: "2003", title: "First Award", desc: "Received the Maharashtra Tourism Award for Best Vegetarian Restaurant." },
    { year: "2010", title: "Expansion", desc: "Opened the grand banquet hall and introduced our legendary Rajasthani Thali menu." },
    { year: "2016", title: "National Recognition", desc: "Featured in Times Food Awards — Readers' Choice, Best Vegetarian, three years running." },
    { year: "2023", title: "Silver Jubilee", desc: "Celebrating 25 years of excellence, serving our 50,000th family and launching our heritage catering service." },
  ];

  return (
    <section className="py-24" style={{ background: "#FFFDF8" }}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: "#D4A017", fontFamily: "'Poppins', sans-serif" }}>
            <Clock size={12} />
            Our Legacy
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>
            25 Years of a Story
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px" style={{ background: "#EFE9DD" }} />
          <div className="space-y-12">
            {milestones.map((m, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className="flex-1 md:text-right">
                  {i % 2 === 0 ? (
                    <div className="bg-white rounded-2xl p-6 border ml-12 md:ml-0 shadow-sm" style={{ borderColor: "#EFE9DD" }}>
                      <div className="font-black leading-none mb-2" style={{ fontFamily: "'Raleway', sans-serif", color: "#D4A017", fontSize: "clamp(2.5rem, 5vw, 3.5rem)", letterSpacing: "-0.03em" }}>{m.year}</div>
                      <div className="font-bold text-lg mb-2" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>{m.title}</div>
                      <p className="text-sm leading-relaxed" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>{m.desc}</p>
                    </div>
                  ) : <div />}
                </div>
                <div className="absolute left-3 md:static md:flex-none md:flex md:items-center md:justify-center">
                  <div className="w-7 h-7 rounded-full border-2 flex items-center justify-center" style={{ background: "#0F5132", borderColor: "#0F5132" }}>
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                </div>
                <div className="flex-1">
                  {i % 2 !== 0 ? (
                    <div className="bg-white rounded-2xl p-6 border ml-12 md:ml-0 shadow-sm" style={{ borderColor: "#EFE9DD" }}>
                      <div className="font-black leading-none mb-2" style={{ fontFamily: "'Raleway', sans-serif", color: "#D4A017", fontSize: "clamp(2.5rem, 5vw, 3.5rem)", letterSpacing: "-0.03em" }}>{m.year}</div>
                      <div className="font-bold text-lg mb-2" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>{m.title}</div>
                      <p className="text-sm leading-relaxed" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>{m.desc}</p>
                    </div>
                  ) : <div />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
function Gallery() {
  const images = [
    { src: IMG.interior1, alt: "Elegant dining room", tall: true },
    { src: IMG.food2, alt: "Gourmet appetizer", tall: false },
    { src: IMG.interior3, alt: "Crystal chandelier", tall: false },
    { src: IMG.interior5, alt: "Restaurant ambience", tall: true },
    { src: IMG.food3, alt: "Layered salad", tall: false },
    { src: IMG.interior4, alt: "Restaurant interior", tall: false },
    { src: IMG.food4, alt: "Appetizers and drinks", tall: false },
    { src: IMG.food1, alt: "Gourmet spread", tall: false },
  ];

  return (
    <section id="gallery" className="py-24" style={{ background: "#F5F0E8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: "#D4A017", fontFamily: "'Poppins', sans-serif" }}>
            <Instagram size={12} />
            Our Ambience
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>
            A Space for Every Moment
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px]">
          {images.map((img, i) => (
            <div key={i} className={`group relative overflow-hidden rounded-2xl bg-stone-200 ${img.tall ? "row-span-2" : ""} ${i === 0 ? "md:col-span-1" : ""}`}>
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center" style={{ background: "rgba(15,81,50,0.4)" }}>
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Instagram size={18} className="text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
function Reviews() {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx(i => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIdx(i => (i + 1) % reviews.length);

  const visible = [
    reviews[idx],
    reviews[(idx + 1) % reviews.length],
    reviews[(idx + 2) % reviews.length],
  ];

  return (
    <section id="reviews" className="py-24" style={{ background: "#FFFDF8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: "#D4A017", fontFamily: "'Poppins', sans-serif" }}>
            <Star size={12} />
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>
            What Our Guests Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {visible.map((r, i) => (
            <div key={i} className="bg-white rounded-2xl p-7 border shadow-sm transition-all duration-300" style={{ borderColor: "#EFE9DD" }}>
              <div className="flex gap-1 mb-4">
                {Array(r.rating).fill(0).map((_, j) => (
                  <Star key={j} size={14} fill="#D4A017" stroke="none" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6 italic" style={{ color: "#1B1B1B", fontFamily: "'Poppins', sans-serif" }}>
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: "#0F5132" }}>
                  {r.avatar}
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>{r.name}</div>
                  <div className="text-xs" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>{r.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-3">
          <button onClick={prev} className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105" style={{ borderColor: "#EFE9DD", color: "#0F5132" }}>
            <ChevronLeft size={18} />
          </button>
          {reviews.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} className="w-2 h-2 rounded-full transition-all" style={{ background: i === idx ? "#0F5132" : "#EFE9DD" }} />
          ))}
          <button onClick={next} className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105" style={{ borderColor: "#EFE9DD", color: "#0F5132" }}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Awards ───────────────────────────────────────────────────────────────────
function Awards() {
  const awards = [
    { icon: <Award size={28} />, title: "Best Veg Restaurant", sub: "Maharashtra 2022" },
    { icon: <Star size={28} />, title: "Top Rated", sub: "Times Food Awards" },
    { icon: <Shield size={28} />, title: "Food Safety Certified", sub: "FSSAI Grade A" },
    { icon: <Clock size={28} />, title: "Since 1998", sub: "25 Years of Legacy" },
  ];

  return (
    <section className="py-20 border-y" style={{ background: "#0F5132", borderColor: "#0F5132" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {awards.map((a, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-3">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "rgba(212,160,23,0.15)", color: "#D4A017" }}>
                {a.icon}
              </div>
              <div className="font-bold text-lg text-white" style={{ fontFamily: "'Raleway', sans-serif" }}>{a.title}</div>
              <div className="text-xs tracking-wide" style={{ color: "rgba(255,253,248,0.6)", fontFamily: "'Poppins', sans-serif" }}>{a.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Reservation CTA ──────────────────────────────────────────────────────────
function ReservationCTA() {
  const [form, setForm] = useState({ name: "", phone: "", date: "", guests: "2", note: "" });
  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <section id="reservation" className="py-24" style={{ background: "#FFFDF8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2" style={{ background: "#0F5132" }}>
          <div className="p-12 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-4 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: "#D4A017", fontFamily: "'Poppins', sans-serif" }}>
              <Utensils size={12} />
              Reservations
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight leading-tight" style={{ fontFamily: "'Raleway', sans-serif" }}>
              Reserve Your<br />Table Today
            </h2>
            <p className="text-base mb-8" style={{ color: "rgba(255,253,248,0.7)", fontFamily: "'Poppins', sans-serif" }}>
              Enjoy an unforgettable vegetarian dining experience. We accommodate dietary preferences, special occasions, and large groups.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+912212345678"
                className="flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-105"
                style={{ background: "#D4A017", color: "#1B1B1B", fontFamily: "'Poppins', sans-serif" }}
              >
                <Phone size={15} /> Call Restaurant
              </a>
            </div>
          </div>

          <div className="bg-white p-12">
            <h3 className="text-2xl font-bold mb-7" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>Book a Table</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1.5 tracking-wide uppercase" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>Full Name</label>
                <input name="name" value={form.name} onChange={handle} placeholder="Your name" className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2" style={{ borderColor: "#EFE9DD", fontFamily: "'Poppins', sans-serif", color: "#1B1B1B" }} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5 tracking-wide uppercase" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>Phone</label>
                <input name="phone" value={form.phone} onChange={handle} placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2" style={{ borderColor: "#EFE9DD", fontFamily: "'Poppins', sans-serif", color: "#1B1B1B" }} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5 tracking-wide uppercase" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>Date</label>
                <input type="date" name="date" value={form.date} onChange={handle} className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2" style={{ borderColor: "#EFE9DD", fontFamily: "'Poppins', sans-serif", color: "#1B1B1B" }} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5 tracking-wide uppercase" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>Guests</label>
                <select name="guests" value={form.guests} onChange={handle} className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2" style={{ borderColor: "#EFE9DD", fontFamily: "'Poppins', sans-serif", color: "#1B1B1B" }}>
                  {["1","2","3","4","5","6","7","8+"].map(n => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1.5 tracking-wide uppercase" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>Special Request</label>
                <textarea name="note" value={form.note} onChange={handle} rows={2} placeholder="Anniversary, Jain food, allergies..." className="w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 resize-none" style={{ borderColor: "#EFE9DD", fontFamily: "'Poppins', sans-serif", color: "#1B1B1B" }} />
              </div>
              <div className="sm:col-span-2">
                <button
                  className="w-full py-4 rounded-xl text-white font-semibold text-base transition-all hover:opacity-90 hover:scale-[1.01]"
                  style={{ background: "#0F5132", fontFamily: "'Poppins', sans-serif" }}
                >
                  Confirm Reservation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Order Online ─────────────────────────────────────────────────────────────
function OrderOnline() {
  return (
    <section id="order" className="py-16 border-y" style={{ background: "#F5F0E8", borderColor: "#EFE9DD" }}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-xs tracking-[0.2em] uppercase font-medium mb-3" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>Order from Home</p>
        <h2 className="text-3xl font-extrabold mb-3" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>Order Online</h2>
        <p className="text-sm mb-8" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>Food ordering is securely handled through Swiggy and Zomato. We do not process online payments directly.</p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <a
            href="https://swiggy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-10 py-5 rounded-2xl font-semibold text-base border-2 transition-all hover:scale-105 hover:shadow-lg"
            style={{ background: "#FC8019", borderColor: "#FC8019", color: "#ffffff", fontFamily: "'Poppins', sans-serif" }}
          >
            <span className="text-2xl">🛵</span> Order on Swiggy
          </a>
          <a
            href="https://zomato.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-10 py-5 rounded-2xl font-semibold text-base border-2 transition-all hover:scale-105 hover:shadow-lg"
            style={{ background: "#CB202D", borderColor: "#CB202D", color: "#ffffff", fontFamily: "'Poppins', sans-serif" }}
          >
            <span className="text-2xl">🍽️</span> Order on Zomato
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Restaurant Info ──────────────────────────────────────────────────────────
function RestaurantInfo() {
  const hours = [
    { day: "Mon – Thu", time: "11:30 AM – 10:30 PM" },
    { day: "Fri – Sat", time: "11:30 AM – 11:30 PM" },
    { day: "Sunday", time: "10:00 AM – 11:00 PM" },
  ];
  const amenities = [
    { icon: <Car size={18} />, label: "Valet Parking" },
    { icon: <Users size={18} />, label: "Family Dining" },
    { icon: <Wind size={18} />, label: "Air Conditioned" },
    { icon: <Building2 size={18} />, label: "Private Hall" },
  ];

  return (
    <section id="location" className="py-24" style={{ background: "#FFFDF8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>
            Visit Us
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-3" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>Opening Hours</h3>
              {hours.map((h, i) => (
                <div key={i} className="flex justify-between py-2 border-b" style={{ borderColor: "#EFE9DD" }}>
                  <span className="text-sm font-medium" style={{ color: "#1B1B1B", fontFamily: "'Poppins', sans-serif" }}>{h.day}</span>
                  <span className="text-sm" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>{h.time}</span>
                </div>
              ))}
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>Amenities</h3>
              <div className="grid grid-cols-2 gap-3">
                {amenities.map((a, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm" style={{ color: "#1B1B1B", fontFamily: "'Poppins', sans-serif" }}>
                    <div style={{ color: "#0F5132" }}>{a.icon}</div>
                    {a.label}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" style={{ color: "#0F5132" }} />
                <span className="text-sm" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>14, Dharmaraj Marg, Andheri West, Mumbai 400053</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} style={{ color: "#0F5132" }} />
                <a href="tel:+912212345678" className="text-sm hover:underline" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>+91 22 1234 5678</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} style={{ color: "#0F5132" }} />
                <a href="mailto:hello@Annapoorna.in" className="text-sm hover:underline" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>hello@Annapoorna.in</a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-2xl overflow-hidden bg-stone-200" style={{ minHeight: "360px" }}>
            <iframe
              title="Annapoorna Restaurant Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.262!2d72.8362!3d19.1197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA3JzEwLjkiTiA3MsKwNTAnMTAuMyJF!5e0!3m2!1sen!2sin!4v1688000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "360px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Instagram Gallery ────────────────────────────────────────────────────────
function InstagramGallery() {
  const instaImgs = [IMG.dish1, IMG.sweets, IMG.food2, IMG.dish2, IMG.food3, IMG.dish3];
  return (
    <section className="py-20" style={{ background: "#F5F0E8" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="text-xs tracking-[0.2em] uppercase font-medium mb-1" style={{ color: "#D4A017", fontFamily: "'Poppins', sans-serif" }}>Follow Along</div>
            <h2 className="text-3xl font-extrabold" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>@Annapoorna.in</h2>
          </div>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-all hover:scale-105" style={{ borderColor: "#0F5132", color: "#0F5132", fontFamily: "'Poppins', sans-serif" }}>
            <Instagram size={16} /> Follow
          </a>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {instaImgs.map((src, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl aspect-square bg-stone-200">
              <img src={src} alt={`Instagram ${i + 1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" style={{ background: "rgba(15,81,50,0.5)" }}>
                <Heart size={20} className="text-white" fill="white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  return (
    <section className="py-24" style={{ background: "#FFFDF8" }}>
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold tracking-tight" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>
            Frequently Asked
          </h2>
        </div>
        <Accordion.Root type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <Accordion.Item
              key={i}
              value={`faq-${i}`}
              className="border rounded-2xl overflow-hidden"
              style={{ borderColor: "#EFE9DD", background: "#ffffff" }}
            >
              <Accordion.Trigger className="w-full flex items-center justify-between p-6 text-left group">
                <span className="font-semibold text-base" style={{ fontFamily: "'Raleway', sans-serif", color: "#1B1B1B" }}>{faq.q}</span>
                <ChevronDown size={18} className="flex-shrink-0 transition-transform duration-300 group-data-[state=open]:rotate-180" style={{ color: "#0F5132" }} />
              </Accordion.Trigger>
              <Accordion.Content className="overflow-hidden data-[state=open]:animate-none">
                <div className="px-6 pb-6 text-sm leading-relaxed" style={{ color: "#666666", fontFamily: "'Poppins', sans-serif" }}>
                  {faq.a}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer id="contact" style={{ background: "#0A2918", color: "rgba(255,253,248,0.8)" }}>
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16 border-b pb-16" style={{ borderColor: "rgba(255,253,248,0.1)" }}>
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#D4A017" }}>
                <Leaf size={18} className="text-white" />
              </div>
              <div>
                <div className="font-bold text-lg text-white" style={{ fontFamily: "'Raleway', sans-serif" }}>Annapoorna</div>
                <div className="text-[9px] tracking-[0.2em] uppercase" style={{ color: "#D4A017" }}>Since 1998</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Mumbai's most beloved vegetarian restaurant. Twenty-five years of authentic flavors and unforgettable hospitality.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: "rgba(255,253,248,0.08)" }}>
                  <Icon size={16} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-5 text-sm tracking-wide" style={{ fontFamily: "'Raleway', sans-serif" }}>Quick Links</h4>
            <ul className="space-y-2.5">
              {["Menu", "About Us", "Specialities", "Gallery", "Reviews", "Catering"].map(l => (
                <li key={l}><a href="#" className="text-sm hover:text-white transition-colors" style={{ fontFamily: "'Poppins', sans-serif" }}>{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-5 text-sm tracking-wide" style={{ fontFamily: "'Raleway', sans-serif" }}>Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                <MapPin size={15} className="mt-0.5 flex-shrink-0" style={{ color: "#D4A017" }} />
                14, Dharmaraj Marg, Andheri West, Mumbai 400053
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                <Phone size={15} style={{ color: "#D4A017" }} />
                +91 22 1234 5678
              </li>
              <li className="flex items-center gap-2 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
                <Mail size={15} style={{ color: "#D4A017" }} />
                hello@Annapoorna.in
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-5 text-sm tracking-wide" style={{ fontFamily: "'Raleway', sans-serif" }}>Newsletter</h4>
            <p className="text-sm mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>Get seasonal menus, events, and exclusive offers.</p>
            <div className="flex flex-col gap-2">
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                style={{ background: "rgba(255,253,248,0.08)", color: "#FFFDF8", fontFamily: "'Poppins', sans-serif", border: "1px solid rgba(255,253,248,0.12)" }}
              />
              <button className="w-full py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90" style={{ background: "#D4A017", color: "#1B1B1B", fontFamily: "'Poppins', sans-serif" }}>
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs" style={{ color: "rgba(255,253,248,0.4)", fontFamily: "'Poppins', sans-serif" }}>
          <span>© 2024 Annapoorna Restaurant. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen" style={{ background: "#FFFDF8" }}>
      <Navbar />
      <Hero />
      <TrustSection />
      <SignatureDishes />
      <WhyChooseUs />
      <RestaurantStory />
      <Gallery />
      <Reviews />
      <Awards />
      <ReservationCTA />
      <OrderOnline />
      <RestaurantInfo />
      <InstagramGallery />
      <FAQ />
      <Footer />
    </div>
  );
}
