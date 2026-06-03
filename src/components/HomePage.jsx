"use client"
import { useState, useEffect, useRef } from "react";

// ── Lucide-style inline SVGs ──────────────────────────────────────────────────
const SearchIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);
const UserIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const CartIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);
const MenuIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);
const ChevronLeft = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const ChevronRight = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);
const StarIcon = ({ filled }) => (
  <svg width="14" height="14" fill={filled ? "#FFD400" : "none"} stroke="#FFD400" strokeWidth="2" viewBox="0 0 24 24">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
  </svg>
);
const YouTubeIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon fill="#000" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
);
const ShieldIcon = () => (
  <svg width="40" height="40" fill="none" stroke="#FFD400" strokeWidth="1.5" viewBox="0 0 24 24">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const ZapIcon = () => (
  <svg width="24" height="24" fill="none" stroke="#15F5BA" strokeWidth="2" viewBox="0 0 24 24">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="16" height="16" fill="none" stroke="#15F5BA" strokeWidth="2.5" viewBox="0 0 24 24">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const MapPinIcon = () => (
  <svg width="20" height="20" fill="none" stroke="#FFD400" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const PhoneIcon = () => (
  <svg width="20" height="20" fill="none" stroke="#FFD400" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.08 3.4 2 2 0 0 1 3.06 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const MailIcon = () => (
  <svg width="20" height="20" fill="none" stroke="#FFD400" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
);
const PlayIcon = () => (
  <svg width="48" height="48" fill="#FFD400" viewBox="0 0 24 24">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);

// ── DATA ─────────────────────────────────────────────────────────────────────
const BRANDS = [
  { name: "MuscleBlaze", color: "#FF6B35", abbr: "MB" },
  { name: "OZiva", color: "#15F5BA", abbr: "OZ" },
  { name: "Instant Labs", color: "#FFD400", abbr: "IL" },
  { name: "WholeTruth", color: "#FF4ECD", abbr: "WT" },
  { name: "Optimum Nutrition", color: "#4EA8FF", abbr: "ON" },
];

const HERO_SLIDES = [
  {
    tag: "NEW LAUNCH",
    title: "UNLEASH YOUR",
    accent: "BEAST MODE",
    subtitle: "Premium Whey Protein with 25g protein per serving. Zero compromises on quality.",
    cta: "Shop Now",
    badge: "₹2,499",
    gradient: "from-[#FFD400]/20 via-transparent to-[#15F5BA]/10",
    accentColor: "#FFD400",
    imgBg: "#FFD400",
    label: "WHEY PROTEIN",
  },
  {
    tag: "BESTSELLER",
    title: "FUEL YOUR",
    accent: "RECOVERY",
    subtitle: "Advanced BCAA formula with electrolytes for faster muscle recovery post workout.",
    cta: "Explore",
    badge: "₹1,799",
    gradient: "from-[#15F5BA]/20 via-transparent to-[#FFD400]/10",
    accentColor: "#15F5BA",
    imgBg: "#15F5BA",
    label: "BCAA COMPLEX",
  },
  {
    tag: "LIMITED OFFER",
    title: "BUILD YOUR",
    accent: "DREAM PHYSIQUE",
    subtitle: "Mass Gainer with 1250 calories per serving. Engineered for serious size gains.",
    cta: "Buy Now",
    badge: "₹3,199",
    gradient: "from-[#FF6B35]/20 via-transparent to-[#FFD400]/10",
    accentColor: "#FF6B35",
    imgBg: "#FF6B35",
    label: "MASS GAINER",
  },
];

const POPULAR_PRODUCTS = [
  { name: "Gold Standard Whey", brand: "Optimum Nutrition", price: "₹5,299", originalPrice: "₹6,499", rating: 4.8, reviews: 2341, tag: "BESTSELLER", color: "#FFD400" },
  { name: "Raw Whey Protein", brand: "MuscleBlaze", price: "₹1,999", originalPrice: "₹2,799", rating: 4.6, reviews: 1892, tag: "HOT", color: "#FF6B35" },
  { name: "Plant Protein", brand: "WholeTruth", price: "₹2,499", originalPrice: "₹2,999", rating: 4.7, reviews: 987, tag: "NEW", color: "#15F5BA" },
  { name: "Performance BCAA", brand: "OZiva", price: "₹1,299", originalPrice: "₹1,599", rating: 4.5, reviews: 743, tag: "TRENDING", color: "#4EA8FF" },
  { name: "Creatine Mono", brand: "Instant Labs", price: "₹899", originalPrice: "₹1,199", rating: 4.9, reviews: 3201, tag: "TOP RATED", color: "#FF4ECD" },
  { name: "Pre-Workout X", brand: "MuscleBlaze", price: "₹1,599", originalPrice: "₹1,999", rating: 4.4, reviews: 521, tag: "POPULAR", color: "#FFD400" },
];

const DISCOUNT_PRODUCTS = [
  { name: "Casein Protein", brand: "ON", discount: "40% OFF", price: "₹3,899", color: "#FFD400", emoji: "🏋️" },
  { name: "L-Glutamine", brand: "MB", discount: "35% OFF", price: "₹699", color: "#15F5BA", emoji: "💪" },
  { name: "Omega-3 Fish Oil", brand: "WT", discount: "50% OFF", price: "₹449", color: "#FF6B35", emoji: "🐟" },
  { name: "Multivitamin Pro", brand: "OZ", discount: "45% OFF", price: "₹899", color: "#4EA8FF", emoji: "💊" },
];

const GOALS = [
  {
    id: "weight-loss",
    label: "Weight Loss",
    icon: "🔥",
    color: "#FF6B35",
    products: [
      { name: "Fat Burner Elite", price: "₹1,499", brand: "MuscleBlaze" },
      { name: "Green Tea Extract", price: "₹599", brand: "WholeTruth" },
      { name: "CLA 1000mg", price: "₹799", brand: "OZiva" },
    ],
  },
  {
    id: "muscle-gain",
    label: "Muscle Gain",
    icon: "💪",
    color: "#FFD400",
    products: [
      { name: "Mass Gainer 3kg", price: "₹2,999", brand: "MuscleBlaze" },
      { name: "Gold Whey 2kg", price: "₹5,299", brand: "Optimum Nutrition" },
      { name: "Creatine HCL", price: "₹899", brand: "Instant Labs" },
    ],
  },
  {
    id: "aesthetic",
    label: "Aesthetic Body",
    icon: "✨",
    color: "#15F5BA",
    products: [
      { name: "Whey Isolate", price: "₹3,499", brand: "OZiva" },
      { name: "L-Carnitine", price: "₹799", brand: "MuscleBlaze" },
      { name: "Collagen Peptides", price: "₹1,199", brand: "WholeTruth" },
    ],
  },
  {
    id: "lean-muscle",
    label: "Lean Muscle Mass",
    icon: "⚡",
    color: "#4EA8FF",
    products: [
      { name: "Lean Whey Protein", price: "₹2,799", brand: "OZiva" },
      { name: "BCAA 2:1:1", price: "₹1,299", brand: "Instant Labs" },
      { name: "ZMA Recovery", price: "₹699", brand: "MuscleBlaze" },
    ],
  },
];

const TESTIMONIALS = [
  { name: "Rahul Sharma", location: "Mumbai", rating: 5, text: "HV Nutrition completely transformed my fitness journey. The protein quality is unmatched and delivery is always on time!", avatar: "RS", goal: "Muscle Gain" },
  { name: "Priya Patel", location: "Ahmedabad", rating: 5, text: "Lost 12kg in 4 months with their fat burner stack. Authentic products, verified each one. Absolutely love this store!", avatar: "PP", goal: "Weight Loss" },
  { name: "Arjun Singh", location: "Delhi", rating: 5, text: "The authentication feature gives me full confidence. No fake supplements here. Best supplement store in India!", avatar: "AS", goal: "Lean Muscle" },
  { name: "Sneha Joshi", location: "Pune", rating: 4, text: "Amazing variety and great prices. Their customer support is super helpful. Highly recommend to all fitness enthusiasts.", avatar: "SJ", goal: "Aesthetic Body" },
];

const INSTA_POSTS = [
  { type: "image", gradient: "from-[#FFD400] to-[#FF6B35]", label: "Transformation Tuesday 💪", likes: "2.4K" },
  { type: "video", gradient: "from-[#15F5BA] to-[#4EA8FF]", label: "New Arrivals 🔥", likes: "1.8K" },
  { type: "image", gradient: "from-[#FF4ECD] to-[#FF6B35]", label: "Workout Wednesday 🏋️", likes: "3.1K" },
  { type: "video", gradient: "from-[#FFD400] to-[#15F5BA]", label: "Nutrition Tips 📚", likes: "987" },
  { type: "image", gradient: "from-[#4EA8FF] to-[#FF4ECD]", label: "Customer Results ✨", likes: "5.2K" },
  { type: "image", gradient: "from-[#15F5BA] to-[#FFD400]", label: "Stack of the Month 💊", likes: "1.5K" },
];

// ── COMPONENTS ────────────────────────────────────────────────────────────────

function AnimatedNumber({ value }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let start = 0;
        const end = parseInt(value.replace(/\D/g, ""));
        const dur = 1500;
        const step = end / (dur / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);
  const suffix = value.replace(/[\d,]/g, "");
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => <StarIcon key={i} filled={i <= Math.floor(rating)} />)}
    </div>
  );
}

function ProductCard({ product, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0D0D0D] cursor-pointer transition-all duration-500 group"
      style={{
        transform: hovered ? "translateY(-8px) scale(1.02)" : "translateY(0) scale(1)",
        boxShadow: hovered ? `0 20px 60px ${product.color}30` : "0 4px 20px rgba(0,0,0,0.3)",
        animationDelay: `${index * 100}ms`
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative h-52 flex items-center justify-center overflow-hidden"
        style={{ background: `radial-gradient(circle at center, ${product.color}20 0%, transparent 70%)` }}>
        <div className="text-7xl" style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.5))" }}>
          {["💪","🏋️","⚡","🔥","💊","🧪"][index % 6]}
        </div>
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black tracking-widest text-black"
          style={{ background: product.color }}>
          {product.tag}
        </div>
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3"
          style={{ background: "rgba(0,0,0,0.6)" }}>
          <button className="px-4 py-2 rounded-full text-xs font-bold text-black transition-transform hover:scale-105"
            style={{ background: "#FFD400" }}>Add to Cart</button>
          <button className="px-4 py-2 rounded-full text-xs font-bold border transition-transform hover:scale-105"
            style={{ border: "1px solid #15F5BA", color: "#15F5BA" }}>View</button>
        </div>
      </div>
      <div className="p-4">
        <p className="text-white/40 text-xs mb-1 font-medium tracking-wider uppercase">{product.brand}</p>
        <h3 className="text-white font-bold text-sm mb-2 leading-tight">{product.name}</h3>
        <div className="flex items-center gap-2 mb-3">
          <Stars rating={product.rating} />
          <span className="text-white/40 text-xs">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-white font-black text-lg" style={{ color: product.color }}>{product.price}</span>
            <span className="text-white/30 text-xs line-through ml-2">{product.originalPrice}</span>
          </div>
          <div className="text-xs font-bold px-2 py-1 rounded-lg"
            style={{ background: `${product.color}20`, color: product.color }}>
            SAVE {Math.round((1 - parseInt(product.price.replace(/\D/g,"")) / parseInt(product.originalPrice.replace(/\D/g,""))) * 100)}%
          </div>
        </div>
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [activeGoal, setActiveGoal] = useState("muscle-gain");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [authForm, setAuthForm] = useState({ barcode: "", email: "" });
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [cartCount] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => setHeroSlide(p => (p + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const slide = HERO_SLIDES[heroSlide];
  const goalData = GOALS.find(g => g.id === activeGoal);

  return (
    <div className="min-h-screen text-white overflow-x-hidden" style={{ background: "#000000", fontFamily: "'Rajdhani', 'Barlow Condensed', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Barlow+Condensed:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        :root { --gold: #FFD400; --teal: #15F5BA; --bg: #000000; }
        .font-display { font-family: 'Barlow Condensed', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-ui { font-family: 'Rajdhani', sans-serif; }
        @keyframes slideUp { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes pulse-glow { 0%,100% { box-shadow:0 0 20px #FFD40050; } 50% { box-shadow:0 0 50px #FFD40090, 0 0 100px #FFD40030; } }
        @keyframes ticker { from { transform:translateX(0); } to { transform:translateX(-50%); } }
        @keyframes float { 0%,100% { transform:translateY(0px); } 50% { transform:translateY(-12px); } }
        @keyframes spin-slow { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @keyframes scanline { 0% { top:-100%; } 100% { top:100%; } }
        .slide-up { animation: slideUp 0.7s ease forwards; }
        .fade-in { animation: fadeIn 0.5s ease forwards; }
        .pulse-glow { animation: pulse-glow 3s infinite; }
        .ticker-wrap { animation: ticker 30s linear infinite; }
        .float-anim { animation: float 4s ease-in-out infinite; }
        .spin-slow { animation: spin-slow 20s linear infinite; }
        .hero-text-enter { animation: slideUp 0.8s ease forwards; }
        ::-webkit-scrollbar { width:6px; }
        ::-webkit-scrollbar-track { background:#0D0D0D; }
        ::-webkit-scrollbar-thumb { background:#FFD400; border-radius:3px; }
        .section-fade { opacity:0; transform:translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .section-visible { opacity:1; transform:translateY(0); }
        input, textarea { background: transparent; outline: none; }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.3); }
      `}</style>

      {/* ── TOP TICKER ── */}
      <div className="overflow-hidden py-2 border-b border-white/10" style={{ background: "#FFD400" }}>
        <div className="flex ticker-wrap whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="flex items-center gap-8 px-4 font-display font-bold text-xs tracking-widest text-black uppercase">
              {["🚚 FREE DELIVERY ABOVE ₹999", "⚡ 100% AUTHENTIC PRODUCTS", "🔒 VERIFIED SUPPLEMENTS", "💊 25,000+ HAPPY CUSTOMERS", "🌟 COD AVAILABLE", "🏆 INDIA'S MOST TRUSTED SUPPLEMENT STORE"].map((t, j) => (
                <span key={j} className="flex items-center gap-2">{t} <span className="text-black/40">•</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── PRIMARY NAVBAR ── */}
      <nav className="sticky top-0 z-50 transition-all duration-300"
        style={{ background: scrollY > 50 ? "rgba(0,0,0,0.95)" : "rgba(0,0,0,0.8)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,212,0,0.2)" }}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="relative w-10 h-10 rounded-xl flex items-center justify-center font-display font-black text-black text-lg spin-slow"
              style={{ background: "linear-gradient(135deg, #FFD400, #FF6B35)" }}>
              <span className="spin-slow" style={{ animationPlayState: "paused", animation: "none" }}>HV</span>
            </div>
            <div>
              <div className="font-display font-black text-xl tracking-wider leading-none" style={{ color: "#FFD400" }}>HV NUTRITION</div>
              <div className="text-[9px] tracking-[4px] text-white/40 font-ui uppercase">Fuel Your Potential</div>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {["Home", "Shop", "Category", "About", "Contact"].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`}
                className="font-ui font-semibold text-sm tracking-wider text-white/70 hover:text-[#FFD400] transition-colors duration-200 relative group uppercase">
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 group-hover:w-full transition-all duration-300" style={{ background: "#FFD400" }} />
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3">
            <button className="p-2 text-white/60 hover:text-[#FFD400] transition-colors"><SearchIcon /></button>
            <button className="p-2 text-white/60 hover:text-[#FFD400] transition-colors"><UserIcon /></button>
            <button className="p-2 text-white/60 hover:text-[#FFD400] transition-colors relative">
              <CartIcon />
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-[10px] font-black text-black flex items-center justify-center" style={{ background: "#FFD400" }}>{cartCount}</span>
            </button>
            <button className="md:hidden p-2 text-white/60" onClick={() => setMobileMenu(!mobileMenu)}>
              <MenuIcon />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden border-t border-white/10 p-4 flex flex-col gap-3" style={{ background: "rgba(0,0,0,0.98)" }}>
            {["Home", "Shop", "Category", "About", "Contact"].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="font-ui font-semibold text-sm tracking-wider text-white/70 py-2 border-b border-white/5 uppercase"
                onClick={() => setMobileMenu(false)}>{link}</a>
            ))}
          </div>
        )}
      </nav>

      {/* ── SECONDARY NAVBAR ── */}
      <div className="border-b border-white/10 overflow-x-auto" style={{ background: "#0D0D0D" }}>
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-0 min-w-max">
          {/* Brands Mega */}
          <div className="relative group">
            <button className="px-4 py-3 font-ui text-xs tracking-wider text-white/60 hover:text-[#FFD400] transition-colors flex items-center gap-1.5 uppercase font-semibold border-r border-white/10">
              All Brands <span className="text-[10px]">▼</span>
            </button>
            <div className="absolute top-full left-0 hidden group-hover:flex flex-col gap-1 p-3 rounded-b-xl border border-white/10 z-50 min-w-48"
              style={{ background: "#111", borderTop: "2px solid #FFD400" }}>
              {BRANDS.map(b => (
                <button key={b.name} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors text-left">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white"
                    style={{ background: b.color }}>{b.abbr}</div>
                  <span className="font-ui text-xs text-white/70 hover:text-white">{b.name}</span>
                </button>
              ))}
            </div>
          </div>
          {["OZiva", "Offers 🔥", "Our Story", "Authenticate", "Chat Support 💬"].map((item, i) => (
            <button key={i}
              className="px-4 py-3 font-ui text-xs tracking-wider whitespace-nowrap transition-colors border-r border-white/10 font-semibold uppercase"
              style={{ color: item.includes("Offers") ? "#FFD400" : item.includes("Authenticate") ? "#15F5BA" : "rgba(255,255,255,0.6)" }}>
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* ── HERO SLIDER ── */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#000" }}>
        {/* Animated BG */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: "repeating-linear-gradient(0deg, #FFD400 0px, transparent 1px, transparent 60px, #FFD400 61px), repeating-linear-gradient(90deg, #FFD400 0px, transparent 1px, transparent 60px, #FFD400 61px)" }} />
        </div>
        <div className="absolute top-0 right-0 w-[60%] h-full opacity-20 transition-all duration-1000"
          style={{ background: `radial-gradient(ellipse at right, ${slide.accentColor}60 0%, transparent 60%)` }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 opacity-10 transition-all duration-1000"
          style={{ background: `radial-gradient(circle, ${slide.accentColor} 0%, transparent 70%)` }} />

        <div className="relative max-w-7xl mx-auto px-4 w-full py-20 md:py-0">
          <div className="grid md:grid-cols-2 gap-12 items-center min-h-[90vh]">
            <div key={heroSlide} className="hero-text-enter space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-display font-bold tracking-widest uppercase"
                style={{ borderColor: `${slide.accentColor}50`, color: slide.accentColor, background: `${slide.accentColor}10` }}>
                <ZapIcon />{slide.tag}
              </div>
              <h1 className="font-display text-6xl md:text-8xl font-black leading-none tracking-tight">
                <span className="block text-white/80">{slide.title}</span>
                <span className="block" style={{
                  color: slide.accentColor,
                  WebkitTextStroke: `2px ${slide.accentColor}`,
                  textShadow: `0 0 60px ${slide.accentColor}60`
                }}>{slide.accent}</span>
              </h1>
              <p className="font-body text-white/50 text-base leading-relaxed max-w-sm">{slide.subtitle}</p>
              <div className="flex flex-wrap items-center gap-4">
                <button className="px-8 py-4 font-display font-bold text-sm tracking-widest text-black rounded-xl uppercase transition-all duration-300 hover:scale-105 pulse-glow"
                  style={{ background: slide.accentColor }}>
                  {slide.cta} →
                </button>
                <div className="flex items-center gap-2">
                  <div className="font-display text-3xl font-black" style={{ color: slide.accentColor }}>{slide.badge}</div>
                  <div className="text-white/40 text-xs font-body">Starting<br/>from</div>
                </div>
              </div>
              <div className="flex items-center gap-6 pt-2">
                {[["25K+", "Customers"], ["100%", "Authentic"], ["50+", "Brands"]].map(([n, l]) => (
                  <div key={l}>
                    <div className="font-display font-black text-xl" style={{ color: "#FFD400" }}>{n}</div>
                    <div className="text-white/40 text-xs font-body">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-72 h-72 md:w-96 md:h-96 float-anim">
                <div className="absolute inset-0 rounded-full opacity-20 blur-3xl"
                  style={{ background: slide.accentColor }} />
                <div className="absolute inset-8 rounded-full flex items-center justify-center border-2"
                  style={{ borderColor: `${slide.accentColor}30`, background: `radial-gradient(circle, ${slide.accentColor}15, transparent)` }}>
                  <div className="text-center">
                    <div className="text-8xl mb-4">🏋️</div>
                    <div className="font-display font-black text-2xl tracking-wider" style={{ color: slide.accentColor }}>{slide.label}</div>
                  </div>
                </div>
                {/* Orbit ring */}
                <div className="absolute inset-0 rounded-full border border-dashed opacity-30 spin-slow"
                  style={{ borderColor: slide.accentColor }} />
                {[0, 90, 180, 270].map(deg => (
                  <div key={deg} className="absolute w-4 h-4 rounded-full"
                    style={{
                      background: slide.accentColor,
                      top: "50%", left: "50%",
                      transform: `rotate(${deg}deg) translateX(180px) translateY(-50%)`,
                    }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <button onClick={() => setHeroSlide(p => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#FFD400] hover:text-[#FFD400] transition-all">
            <ChevronLeft />
          </button>
          <div className="flex gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button key={i} onClick={() => setHeroSlide(i)}
                className="transition-all duration-300 rounded-full"
                style={{ width: i === heroSlide ? 32 : 8, height: 8, background: i === heroSlide ? "#FFD400" : "rgba(255,255,255,0.2)" }} />
            ))}
          </div>
          <button onClick={() => setHeroSlide(p => (p + 1) % HERO_SLIDES.length)}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#FFD400] hover:text-[#FFD400] transition-all">
            <ChevronRight />
          </button>
        </div>
      </section>

      {/* ── BRAND LOGOS ── */}
      <section className="py-10 border-y border-white/10" style={{ background: "#080808" }}>
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-white/30 text-xs font-ui tracking-[4px] uppercase mb-8">Official Partners & Brands</p>
          <div className="grid grid-cols-5 gap-4">
            {BRANDS.map(b => (
              <div key={b.name} className="flex flex-col items-center gap-2 p-4 rounded-xl border border-white/5 hover:border-[#FFD400]/30 transition-all cursor-pointer group">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-black text-white text-lg transition-transform group-hover:scale-110"
                  style={{ background: `linear-gradient(135deg, ${b.color}, ${b.color}80)` }}>{b.abbr}</div>
                <span className="font-ui text-xs text-white/40 group-hover:text-white/80 transition-colors text-center leading-tight">{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BANNER ── */}
      <section className="py-12" style={{ background: "linear-gradient(135deg, #FFD400 0%, #FF6B35 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[["25000+", "Happy Customers"], ["500+", "Products"], ["100%", "Authentic"], ["50+", "Brands"]].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-display font-black text-4xl md:text-5xl text-black">
                <AnimatedNumber value={n} />
              </div>
              <div className="font-ui text-sm font-semibold text-black/60 uppercase tracking-wider mt-1">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── POPULAR PRODUCTS ── */}
      <section id="shop" className="py-20" style={{ background: "#000" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[#FFD400] font-ui text-xs tracking-[4px] uppercase mb-2">Our Collection</p>
              <h2 className="font-display font-black text-5xl md:text-6xl text-white">POPULAR <span style={{ color: "#FFD400" }}>PRODUCTS</span></h2>
            </div>
            <button className="hidden md:flex items-center gap-2 px-6 py-3 rounded-xl border border-[#FFD400]/30 text-[#FFD400] font-ui text-sm tracking-wider hover:bg-[#FFD400] hover:text-black transition-all uppercase">
              View All →
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6">
            {POPULAR_PRODUCTS.map((p, i) => <ProductCard key={p.name} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── DISCOUNT SECTION ── */}
      <section className="py-16" style={{ background: "#080808" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#15F5BA] font-ui text-xs tracking-[4px] uppercase mb-2">Limited Time</p>
            <h2 className="font-display font-black text-5xl md:text-6xl text-white">MEGA <span style={{ color: "#15F5BA" }}>DISCOUNTS</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {DISCOUNT_PRODUCTS.map((p, i) => (
              <div key={p.name} className="relative rounded-2xl overflow-hidden p-6 border border-white/10 hover:scale-105 transition-all duration-300 cursor-pointer group"
                style={{ background: `linear-gradient(135deg, ${p.color}15, transparent)`, borderColor: `${p.color}30` }}>
                <div className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-black text-black"
                  style={{ background: p.color }}>{p.discount}</div>
                <div className="text-5xl mb-4">{p.emoji}</div>
                <p className="text-white/40 text-xs font-ui mb-1 uppercase">{p.brand}</p>
                <h3 className="font-display font-bold text-base text-white mb-2">{p.name}</h3>
                <div className="font-display font-black text-xl" style={{ color: p.color }}>{p.price}</div>
                <button className="mt-4 w-full py-2 rounded-lg text-xs font-bold font-ui uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300 text-black"
                  style={{ background: p.color }}>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SHOP BY GOAL ── */}
      <section className="py-20" style={{ background: "#000" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#FFD400] font-ui text-xs tracking-[4px] uppercase mb-2">Personalized</p>
            <h2 className="font-display font-black text-5xl md:text-6xl text-white">SHOP BY <span style={{ color: "#FFD400" }}>YOUR GOAL</span></h2>
            <p className="font-body text-white/40 mt-4 max-w-md mx-auto text-sm">Select your fitness goal and we'll show you the perfect supplements to get there</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {GOALS.map(g => (
              <button key={g.id} onClick={() => setActiveGoal(g.id)}
                className="p-5 rounded-2xl border text-center transition-all duration-300 font-ui font-semibold text-sm uppercase tracking-wider"
                style={{
                  borderColor: activeGoal === g.id ? g.color : "rgba(255,255,255,0.1)",
                  background: activeGoal === g.id ? `${g.color}20` : "transparent",
                  color: activeGoal === g.id ? g.color : "rgba(255,255,255,0.5)",
                  transform: activeGoal === g.id ? "scale(1.05)" : "scale(1)",
                  boxShadow: activeGoal === g.id ? `0 8px 30px ${g.color}30` : "none",
                }}>
                <div className="text-3xl mb-2">{g.icon}</div>
                {g.label}
              </button>
            ))}
          </div>
          {goalData && (
            <div className="grid md:grid-cols-3 gap-6 fade-in">
              {goalData.products.map((p, i) => (
                <div key={p.name} className="p-6 rounded-2xl border hover:scale-105 transition-all duration-300 cursor-pointer group"
                  style={{ borderColor: `${goalData.color}30`, background: `linear-gradient(135deg, ${goalData.color}10, transparent)` }}>
                  <div className="text-4xl mb-4">{["🥛","💪","⚡"][i]}</div>
                  <p className="text-white/40 text-xs font-ui uppercase mb-1">{p.brand}</p>
                  <h3 className="font-display font-bold text-lg text-white mb-3">{p.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-black text-2xl" style={{ color: goalData.color }}>{p.price}</span>
                    <button className="px-4 py-2 rounded-lg text-xs font-bold font-ui uppercase text-black transition-transform hover:scale-105"
                      style={{ background: goalData.color }}>Add to Cart</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── INSTAGRAM SECTION ── */}
      <section className="py-20" style={{ background: "#080808" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#FF4ECD] font-ui text-xs tracking-[4px] uppercase mb-2">Follow Us</p>
            <h2 className="font-display font-black text-5xl md:text-6xl text-white">@HVNUTRITION</h2>
            <a href="#" className="inline-flex items-center gap-2 mt-3 text-[#FF4ECD] font-ui text-sm hover:underline">
              <InstagramIcon /> Follow on Instagram
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {INSTA_POSTS.map((post, i) => (
              <div key={i} className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group">
                <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient}`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  {post.type === "video" && (
                    <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center">
                      <PlayIcon />
                    </div>
                  )}
                  {post.type === "image" && <div className="text-4xl">📸</div>}
                </div>
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                  <div className="text-white font-ui text-xs text-center px-2 font-semibold">{post.label}</div>
                  <div className="text-[#FFD400] font-display font-bold text-sm">♥ {post.likes}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT SECTION ── */}
      <section id="about" className="py-20" style={{ background: "#000" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl opacity-20 blur-3xl" style={{ background: "linear-gradient(135deg, #FFD400, #15F5BA)" }} />
              <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-square flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #FFD40020, #15F5BA10)" }}>
                <div className="text-center p-12">
                  <div className="text-[120px] leading-none">🏆</div>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    {[["2018", "Founded"], ["25K+", "Customers"], ["100%", "Authentic"], ["50+", "Brands"]].map(([n, l]) => (
                      <div key={l} className="p-3 rounded-xl bg-white/5">
                        <div className="font-display font-black text-2xl" style={{ color: "#FFD400" }}>{n}</div>
                        <div className="font-ui text-xs text-white/40 uppercase">{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-[#FFD400] font-ui text-xs tracking-[4px] uppercase">Our Story</p>
              <h2 className="font-display font-black text-5xl md:text-6xl leading-none text-white">INDIA'S MOST <span style={{ color: "#FFD400" }}>TRUSTED</span> SUPPLEMENT STORE</h2>
              <p className="font-body text-white/50 leading-relaxed text-sm">Founded in 2018, HV Nutrition was born from a simple mission: to provide fitness enthusiasts across India with 100% authentic, high-quality nutritional supplements at fair prices.</p>
              <p className="font-body text-white/50 leading-relaxed text-sm">We partner directly with brands, ensuring every product you receive is genuine, sealed, and within its shelf life. Our authentication technology lets you verify your purchase with just a scan.</p>
              <div className="space-y-3">
                {["Direct brand partnerships for guaranteed authenticity", "QR-code based product verification system", "ISO certified storage & logistics facilities", "Dedicated nutrition expert support team"].map(t => (
                  <div key={t} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                      style={{ background: "#15F5BA20" }}><CheckIcon /></div>
                    <span className="font-body text-white/60 text-sm">{t}</span>
                  </div>
                ))}
              </div>
              <button className="px-8 py-4 font-display font-bold text-sm tracking-widest text-black rounded-xl uppercase hover:scale-105 transition-transform"
                style={{ background: "linear-gradient(135deg, #FFD400, #FF6B35)" }}>
                Learn More →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── AUTHENTICATE PRODUCT ── */}
      <section className="py-20" style={{ background: "#080808" }}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden p-12 border border-[#15F5BA]/20"
            style={{ background: "linear-gradient(135deg, #15F5BA08, #FFD40008)" }}>
            <div className="absolute top-0 right-0 w-64 h-64 opacity-10"
              style={{ background: "radial-gradient(circle, #15F5BA, transparent)" }} />
            <div className="relative text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
                style={{ background: "#15F5BA15", border: "1px solid #15F5BA30" }}>
                <ShieldIcon />
              </div>
              <p className="text-[#15F5BA] font-ui text-xs tracking-[4px] uppercase mb-2">Verify Before You Consume</p>
              <h2 className="font-display font-black text-5xl text-white">AUTHENTICATE <span style={{ color: "#15F5BA" }}>YOUR PRODUCT</span></h2>
              <p className="font-body text-white/40 mt-3 text-sm">Enter the barcode from your product to instantly verify its authenticity</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="font-ui text-xs tracking-wider text-white/40 uppercase block mb-2">Product Barcode / QR Code</label>
                <input
                  type="text"
                  placeholder="Enter barcode number..."
                  value={authForm.barcode}
                  onChange={e => setAuthForm(p => ({ ...p, barcode: e.target.value }))}
                  className="w-full px-5 py-4 rounded-xl border text-white font-body text-sm focus:border-[#15F5BA] transition-colors"
                  style={{ background: "rgba(21,245,186,0.05)", borderColor: "rgba(21,245,186,0.2)" }}
                />
              </div>
              <div>
                <label className="font-ui text-xs tracking-wider text-white/40 uppercase block mb-2">Your Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={authForm.email}
                  onChange={e => setAuthForm(p => ({ ...p, email: e.target.value }))}
                  className="w-full px-5 py-4 rounded-xl border text-white font-body text-sm focus:border-[#15F5BA] transition-colors"
                  style={{ background: "rgba(21,245,186,0.05)", borderColor: "rgba(21,245,186,0.2)" }}
                />
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-6">
              <button className="px-10 py-4 rounded-xl font-display font-bold text-sm tracking-widest text-black uppercase hover:scale-105 transition-transform"
                style={{ background: "linear-gradient(135deg, #15F5BA, #4EA8FF)" }}>
                🔍 Authenticate Now
              </button>
              <button onClick={() => setAuthForm({ barcode: "", email: "" })}
                className="px-8 py-4 rounded-xl font-display font-bold text-sm tracking-widest uppercase border hover:bg-white/5 transition-colors text-white/60"
                style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                Reset
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20" style={{ background: "#000" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#FFD400] font-ui text-xs tracking-[4px] uppercase mb-2">Reviews</p>
            <h2 className="font-display font-black text-5xl md:text-6xl text-white">WHAT CUSTOMERS <span style={{ color: "#FFD400" }}>SAY</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} className="p-6 rounded-2xl border border-white/10 hover:border-[#FFD400]/30 transition-all duration-300 hover:-translate-y-1"
                style={{ background: "#0D0D0D" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-display font-black text-sm text-black"
                    style={{ background: ["#FFD400","#15F5BA","#FF6B35","#4EA8FF"][i] }}>{t.avatar}</div>
                  <div>
                    <div className="font-ui font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-white/30 text-xs">{t.location}</div>
                  </div>
                </div>
                <Stars rating={t.rating} />
                <p className="font-body text-white/50 text-xs leading-relaxed mt-3">"{t.text}"</p>
                <div className="mt-3 inline-block px-2.5 py-1 rounded-full text-xs font-ui"
                  style={{ background: "#FFD40015", color: "#FFD400" }}>Goal: {t.goal}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT US ── */}
      <section id="contact" className="py-20" style={{ background: "#080808" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-[#FFD400] font-ui text-xs tracking-[4px] uppercase mb-2">Get In Touch</p>
            <h2 className="font-display font-black text-5xl md:text-6xl text-white">CONTACT <span style={{ color: "#FFD400" }}>US</span></h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-white/10 h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14885.060700905!2d72.8306!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sin!4v1697800000000!5m2!1sen!2sin"
                width="100%" height="100%" style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="HV Nutrition Location"
              />
            </div>
            {/* Form + Address */}
            <div className="space-y-6">
              <div className="space-y-2">
                {[
                  [<MapPinIcon />, "123, Ring Road, Surat, Gujarat - 395003"],
                  [<PhoneIcon />, "+91 98765 43210"],
                  [<MailIcon />, "support@hvnutrition.in"],
                ].map(([icon, text], i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/3">
                    {icon}<span className="font-body text-white/60 text-sm">{text}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input type="text" placeholder="Your Name"
                    value={contactForm.name} onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))}
                    className="px-4 py-3 rounded-xl border text-white font-body text-sm w-full"
                    style={{ background: "rgba(255,212,0,0.05)", borderColor: "rgba(255,212,0,0.15)" }} />
                  <input type="email" placeholder="Your Email"
                    value={contactForm.email} onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))}
                    className="px-4 py-3 rounded-xl border text-white font-body text-sm w-full"
                    style={{ background: "rgba(255,212,0,0.05)", borderColor: "rgba(255,212,0,0.15)" }} />
                </div>
                <textarea placeholder="Your Message..." rows={4}
                  value={contactForm.message} onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border text-white font-body text-sm resize-none"
                  style={{ background: "rgba(255,212,0,0.05)", borderColor: "rgba(255,212,0,0.15)" }} />
                <button className="w-full py-4 rounded-xl font-display font-bold text-sm tracking-widest text-black uppercase hover:scale-[1.02] transition-transform"
                  style={{ background: "linear-gradient(135deg, #FFD400, #FF6B35)" }}>
                  Send Message →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="pt-16 pb-6 border-t border-white/10" style={{ background: "#030303" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
            <div className="col-span-2 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-black text-black text-lg" style={{ background: "#FFD400" }}>HV</div>
                <div className="font-display font-black text-xl" style={{ color: "#FFD400" }}>HV NUTRITION</div>
              </div>
              <p className="font-body text-white/40 text-sm leading-relaxed mb-6 max-w-xs">India's most trusted supplement store. 100% authentic products, verified quality, delivered fast.</p>
              <div className="flex items-center gap-3">
                {[InstagramIcon, FacebookIcon, TwitterIcon, YouTubeIcon].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 hover:border-[#FFD400] hover:text-[#FFD400] text-white/50 transition-all">
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
            {[
              { title: "Quick Links", links: ["Home", "Shop", "Deals", "About Us", "Blog"] },
              { title: "Categories", links: ["Protein", "Pre-Workout", "BCAA", "Vitamins", "Weight Loss"] },
              { title: "Support", links: ["FAQ", "Shipping", "Returns", "Contact Us", "Track Order"] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-display font-bold text-sm tracking-wider text-white uppercase mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map(link => (
                    <li key={link}><a href="#" className="font-body text-white/40 text-sm hover:text-[#FFD400] transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
            <p className="font-body text-white/30 text-xs">© 2024 HV Nutrition. All rights reserved. Made in India 🇮🇳</p>
            <div className="flex items-center gap-4">
              {["Privacy Policy", "Terms of Service", "Refund Policy"].map((link, i) => (
                <a key={i} href="#" className="font-body text-white/30 text-xs hover:text-white/60 transition-colors">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}