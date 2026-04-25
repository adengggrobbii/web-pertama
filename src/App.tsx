"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

// ─── Types ────────────────────────────────────────────────────────────────────
interface FAQItem {
  q: string;
  a: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const faqs: FAQItem[] = [
  {
    q: "What kind of businesses do you work with?",
    a: "We work with ambitious companies across industries—from early-stage startups to established enterprises—that want to implement AI meaningfully, not just experiment with it.",
  },
  {
    q: "How long does a typical engagement take?",
    a: "Most engagements run 4–12 weeks depending on scope. We move fast and deliver results you can see early, not at the end of a long roadmap.",
  },
  {
    q: "Do we need a technical team on our side?",
    a: "No. We handle everything end-to-end and translate complex AI concepts into clear business outcomes for any audience.",
  },
  {
    q: "What does the onboarding process look like?",
    a: "We start with a deep-dive session to understand your goals, constraints, and current systems. From there we build a clear, jargon-free plan and get to work.",
  },
  {
    q: "How is pricing structured?",
    a: "We offer fixed-scope projects and ongoing retainers. No hourly billing, no surprise invoices—just clear agreements from day one.",
  },
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "4.8x", label: "Avg. ROI Multiplier" },
  { value: "J$0", label: "Wasted on Fluff" },
];

const whyUsItems = [
  {
    icon: "⊡",
    title: "No Black Boxes",
    desc: "Every system we build is explainable, auditable, and owned by you.",
  },
  {
    icon: "◈",
    title: "Speed Without Chaos",
    desc: "We ship fast, iterate faster, and never let velocity compromise quality.",
  },
  {
    icon: "◎",
    title: "Hands-On Partners",
    desc: "You work directly with the people building—not account managers.",
  },
  {
    icon: "⊕",
    title: "Business-First AI",
    desc: "Every tool we make is anchored in a real outcome, not a tech demo.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$105",
    period: "/mo",
    desc: "For teams just getting started with AI.",
    features: [
      "1 AI workflow",
      "Monthly strategy call",
      "Email support",
      "Documentation",
    ],
    highlight: false,
  },
  {
    name: "Growth",
    price: "$895",
    period: "/mo",
    desc: "For companies ready to scale AI across teams.",
    features: [
      "Up to 5 AI workflows",
      "Weekly strategy calls",
      "Slack access",
      "Custom integrations",
      "Priority support",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "$1,500+",
    period: "/mo",
    desc: "Full-service AI transformation for complex orgs.",
    features: [
      "Unlimited workflows",
      "Dedicated AI strategist",
      "24/7 support",
      "On-site workshops",
      "Custom SLA",
    ],
    highlight: false,
  },
];

const teamMembers = [
  {
    name: "Mara Vesper",
    role: "AI Strategy Lead",
    img: "https://i.pravatar.cc/300?img=47",
  },
  {
    name: "Dov Sinclair",
    role: "ML Engineer",
    img: "https://i.pravatar.cc/300?img=52",
  },
  {
    name: "Yuki Tanaka",
    role: "Systems Architect",
    img: "https://i.pravatar.cc/300?img=32",
  },
  {
    name: "Cleo Marsh",
    role: "Product Designer",
    img: "https://i.pravatar.cc/300?img=45",
  },
];

const newsItems = [
  {
    category: "CASE STUDY",
    title: "How Orion Cut Ops Time by 60% with One AI Workflow",
    date: "Apr 2025",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
  },
  {
    category: "INSIGHT",
    title: "The Quiet AI Revolution in Mid-Market Finance",
    date: "Mar 2025",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
  },
  {
    category: "OPINION",
    title: "Why Most AI Projects Fail Before They Start",
    date: "Mar 2025",
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80",
  },
];

// ─── Reveal animation wrapper ─────────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all flex flex-col  items-center-safe w-full duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-md border-b border-white/10" : ""
      }`}
    >
      <div className="container mx-auto px-6 py-5 flex items-center justify-between">
        <span className="font-black text-white text-xl tracking-widest uppercase">
          EFFICA®
        </span>
        <div className="hidden md:flex gap-8 text-xs tracking-widest text-white/60 uppercase font-medium">
          {["Services", "Team", "Pricing", "News", "FAQ", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-white transition-colors duration-200"
              >
                {item}
              </a>
            ),
          )}
        </div>
        <button className="border border-white/30 text-white text-xs tracking-widest uppercase px-5 py-2.5 hover:bg-white hover:text-black transition-all duration-200 font-medium">
          Get in Touch
        </button>
      </div>
    </motion.nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen bg-black flex flex-col overflow-hidden items-center-safe">
      {/* BG gradient orb */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(100,200,255,0.15) 0%, rgba(180,80,255,0.08) 50%, transparent 70%)",
          }}
        />
        <motion.div
          className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,80,120,0.12) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-24 flex-1 flex flex-col justify-center">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-white/40 text-xs tracking-[0.3em] uppercase mb-6 font-medium"
            >
              AI Consultancy Studio
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-white font-black uppercase leading-[0.88] mb-8"
              style={{
                fontSize: "clamp(3.5rem, 10vw, 7rem)",
                letterSpacing: "-0.02em",
              }}
            >
              A CLEAR
              <br />
              <span
                style={{
                  WebkitTextStroke: "2px white",
                  color: "transparent",
                }}
              >
                AI PLAN
              </span>
              <br />
              FOR YOUR
              <br />
              BUSINESS.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-white/50 text-base max-w-sm leading-relaxed mb-10"
            >
              We're a hands-on team of AI consultants and builders. No
              buzzwords, no bloat— just systems that work and results you can
              measure.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
              className="flex gap-4 flex-wrap"
            >
              <button className="bg-white text-black font-black text-xs tracking-widest uppercase px-8 py-4 hover:bg-white/90 transition-all duration-200">
                Start Your Plan
              </button>
              <button className="border border-white/30 text-white text-xs tracking-widest uppercase px-8 py-4 hover:border-white/60 transition-all duration-200">
                See Case Studies
              </button>
            </motion.div>
          </div>

          {/* Right – image grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-3"
          >
            <div className="col-span-2 overflow-hidden" style={{ height: 280 }}>
              <img
                src="https://images.unsplash.com/photo-1591453089816-0fbb971b454c?w=800&q=80"
                alt="Team"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="overflow-hidden" style={{ height: 160 }}>
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80"
                alt="Work"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="overflow-hidden" style={{ height: 160 }}>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80"
                alt="Work"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>
        </div>

        {/* Ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-20 border-t border-white/10 pt-8 flex gap-16 overflow-hidden"
        >
          {[
            "AI STRATEGY",
            "WORKFLOW AUTOMATION",
            "ML SYSTEMS",
            "CUSTOM MODELS",
            "TEAM TRAINING",
            "AI AUDITS",
          ].map((tag) => (
            <span
              key={tag}
              className="text-white/25 text-xs tracking-[0.3em] uppercase whitespace-nowrap font-medium"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Why Companies Choose ─────────────────────────────────────────────────────
function WhyChoose() {
  return (
    <section
      className="bg-white py-32 overflow-hidden flex flex-col items-center-safe w-full"
      id="services"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-end mb-20">
          <Reveal>
            <p className="text-black/40 text-xs tracking-[0.3em] uppercase mb-4 font-medium">
              Our Differentiator
            </p>
            <h2
              className="font-black uppercase text-black leading-none"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                letterSpacing: "-0.02em",
              }}
            >
              WHY COMPANIES
              <br />
              CHOOSE
              <br />
              EFFICA<sup className="text-2xl">®</sup>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-black/50 text-base leading-relaxed max-w-sm">
              Your AI ambitions deserve a partner who builds things properly the
              first time, speaks plainly, and takes full accountability for
              outcomes.
            </p>
            <div className="mt-10 flex gap-12">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-black text-4xl text-black">{s.value}</p>
                  <p className="text-black/40 text-xs tracking-widest uppercase mt-1 font-medium">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-black/10">
          {whyUsItems.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <div className="border-r border-black/10 last:border-r-0 p-8 group hover:bg-black transition-colors duration-300">
                <span className="text-3xl block mb-6 group-hover:text-white transition-colors">
                  {item.icon}
                </span>
                <h3 className="font-black text-sm tracking-widest uppercase text-black group-hover:text-white mb-3 transition-colors">
                  {item.title}
                </h3>
                <p className="text-black/50 group-hover:text-white/60 text-sm leading-relaxed transition-colors">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Fast Track CTA ───────────────────────────────────────────────────────────
function FastTrack() {
  return (
    <section className="bg-black flex flex-col items-center-safe w-full py-28 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg, transparent, transparent 60px, rgba(255,255,255,0.02) 60px, rgba(255,255,255,0.02) 61px
          ), repeating-linear-gradient(
            90deg, transparent, transparent 60px, rgba(255,255,255,0.02) 60px, rgba(255,255,255,0.02) 61px
          )`,
        }}
      />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="text-white/30 text-xs tracking-[0.3em] uppercase mb-5 font-medium">
              The Fast Track to AI Success
            </p>
            <h2
              className="font-black text-white uppercase leading-none mb-6"
              style={{
                fontSize: "clamp(2rem, 5vw, 4rem)",
                letterSpacing: "-0.02em",
              }}
            >
              THE FASTER
              <br />
              YOU START, THE
              <br />
              <span
                style={{
                  WebkitTextStroke: "2px rgba(255,255,255,0.4)",
                  color: "transparent",
                }}
              >
                MORE CONFIDENT
              </span>
              <br />
              IT BECOMES.
            </h2>
            <button className="mt-8 bg-white text-black font-black text-xs tracking-widest uppercase px-8 py-4 hover:bg-white/90 transition-all">
              Start Today →
            </button>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="space-y-0">
              {[
                [
                  "01",
                  "Discovery & Audit",
                  "We map your current state and find the highest-impact AI opportunities.",
                ],
                [
                  "02",
                  "Strategic Plan",
                  "A jargon-free roadmap you can actually act on.",
                ],
                [
                  "03",
                  "Build & Deploy",
                  "Real systems, real results—delivered fast.",
                ],
                ["04", "Measure & Scale", "Track ROI and expand what works."],
              ].map(([num, title, desc]) => (
                <div
                  key={num}
                  className="border-t border-white/10 py-6 flex gap-6 items-start group hover:bg-white/5 px-4 transition-colors"
                >
                  <span className="text-white/20 font-black text-xs tracking-widest pt-1">
                    {num}
                  </span>
                  <div>
                    <p className="text-white font-black text-sm tracking-widest uppercase mb-1">
                      {title}
                    </p>
                    <p className="text-white/40 text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── Quote / Testimonial ──────────────────────────────────────────────────────
function Testimonial() {
  return (
    <section className="bg-white py-32 flex flex-col items-center-safe w-full">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="overflow-hidden" style={{ height: 480 }}>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                alt="Client"
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-black/30 text-6xl font-black leading-none mb-6">
              "
            </p>
            <p className="text-black text-2xl leading-relaxed font-medium mb-8">
              We went from having no AI strategy to having a fully deployed
              workflow that saves us 20 hours per week—all in under 6 weeks. No
              fluff, just results.
            </p>
            <div className="border-t border-black/10 pt-6">
              <p className="font-black text-black text-sm tracking-widest uppercase">
                Sarah Goldstein
              </p>
              <p className="text-black/40 text-xs tracking-widest uppercase mt-1">
                COO, Meridian Health —{" "}
                <span className="font-medium">50× efficiency gain</span> in
                first month
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── Start Smart Banner ───────────────────────────────────────────────────────
function StartSmart() {
  return (
    <section className="relative py-40 overflow-hidden bg-black flex flex-col items-center-safe w-full">
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 60%, #1a0040, #003080, #001a40, #400010, #1a0040)",
          opacity: 0.6,
        }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute inset-0 bg-black/50" />
      <Reveal className="relative z-10 text-center">
        <h2
          className="font-black text-white uppercase leading-none mb-6"
          style={{
            fontSize: "clamp(3rem, 9vw, 7rem)",
            letterSpacing: "-0.02em",
          }}
        >
          START SMART.
          <br />
          START SMALL.
        </h2>
        <p className="text-white/40 text-base max-w-lg mx-auto mb-10">
          You don't need a massive AI overhaul to see results. One well-chosen
          workflow can transform your operations.
        </p>
        <button className="border-2 border-white text-white font-black text-xs tracking-widest uppercase px-10 py-5 hover:bg-white hover:text-black transition-all duration-200">
          Book a Free Consultation
        </button>
      </Reveal>
    </section>
  );
}

// ─── Team ─────────────────────────────────────────────────────────────────────
function Team() {
  return (
    <section
      className="bg-white py-32 flex flex-col items-center-safe w-full"
      id="team"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-16">
          <p className="text-black/30 text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            No Salespeople. No Bots.
          </p>
          <h2
            className="font-black uppercase text-black leading-none"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              letterSpacing: "-0.02em",
            }}
          >
            THE TEAM
          </h2>
          <p className="text-black/50 mt-4 max-w-sm">
            You'll speak directly with us. Every decision, every conversation.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {teamMembers.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.1}>
              <div className="group relative overflow-hidden cursor-pointer border-r border-black/10 last:border-r-0">
                <div className="overflow-hidden" style={{ height: 360 }}>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="p-5 border-t border-black/10">
                  <p className="font-black text-black text-sm tracking-widest uppercase">
                    {member.name}
                  </p>
                  <p className="text-black/40 text-xs tracking-widest uppercase mt-1 font-medium">
                    {member.role}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why Us ───────────────────────────────────────────────────────────────────
function WhyUs() {
  return (
    <section
      className="bg-black py-32 flex flex-col items-center-safe w-full"
      id="why"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-20">
          <h2
            className="font-black uppercase text-white leading-none"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              letterSpacing: "-0.02em",
            }}
          >
            WHY US
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-0 border border-white/10">
          {[
            {
              icon: "◈",
              label: "C⊕",
              title: "Skin in the Game",
              desc: "We tie our fees to outcomes when possible. If you don't win, neither do we.",
            },
            {
              icon: "◎",
              label: "J45",
              title: "Radical Transparency",
              desc: "Weekly updates with real metrics—not polished slide decks designed to obscure bad news.",
            },
            {
              icon: "⊗",
              label: "J$0",
              title: "Zero Wasted Budget",
              desc: "We start lean, prove value, then scale. No bloated proposals, no unnecessary tooling.",
            },
            {
              icon: "⊕",
              label: "J50",
              title: "Long-Term Thinking",
              desc: "Every system we build is maintainable, documented, and designed to outlast the engagement.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <div className="border-r border-b border-white/10 last:border-r-0 p-8 group hover:bg-white/5 transition-colors">
                <p className="text-white/20 font-black text-2xl mb-6">
                  {item.label}
                </p>
                <h3 className="font-black text-white text-sm tracking-widest uppercase mb-3">
                  {item.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────
function Pricing() {
  return (
    <section
      className="bg-white py-32 flex flex-col items-center-safe w-full"
      id="pricing"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-16 text-center">
          <p className="text-black/30 text-xs tracking-[0.3em] uppercase mb-4 font-medium">
            Transparent Pricing
          </p>
          <h2
            className="font-black uppercase text-black leading-none"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              letterSpacing: "-0.02em",
            }}
          >
            PRICING
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-0 border border-black/10">
          {pricingPlans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1}>
              <div
                className={`p-8 border-r border-black/10 last:border-r-0 flex flex-col h-full transition-colors duration-300 ${
                  plan.highlight
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-black/5"
                }`}
              >
                <p
                  className={`text-xs tracking-[0.3em] uppercase font-medium mb-6 ${
                    plan.highlight ? "text-white/40" : "text-black/40"
                  }`}
                >
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="font-black text-5xl">{plan.price}</span>
                  <span
                    className={`text-sm ${plan.highlight ? "text-white/40" : "text-black/40"}`}
                  >
                    {plan.period}
                  </span>
                </div>
                <p
                  className={`text-sm mb-8 ${plan.highlight ? "text-white/50" : "text-black/50"}`}
                >
                  {plan.desc}
                </p>
                <ul className="space-y-3 mb-10 flex-1">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={`text-sm flex gap-3 ${plan.highlight ? "text-white/70" : "text-black/60"}`}
                    >
                      <span>→</span> {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`font-black text-xs tracking-widest uppercase py-4 px-6 transition-all duration-200 ${
                    plan.highlight
                      ? "bg-white text-black hover:bg-white/90"
                      : "border border-black text-black hover:bg-black hover:text-white"
                  }`}
                >
                  Get Started
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.3}
          className="mt-16 grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="overflow-hidden" style={{ height: 300 }}>
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=80"
              alt="Mission"
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div>
            <p className="text-black/30 text-xs tracking-[0.3em] uppercase mb-4 font-medium">
              Our Mission
            </p>
            <h3 className="font-black text-black uppercase text-2xl leading-tight mb-4">
              WE DIDN'T BUILD THIS COMPANY TO CHASE TRENDS.
            </h3>
            <p className="text-black/50 leading-relaxed">
              We built it because we were tired of watching companies waste time
              and money on AI initiatives that delivered nothing. Effica exists
              to do this right—honestly, efficiently, and with full
              accountability.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── News ─────────────────────────────────────────────────────────────────────
function News() {
  return (
    <section
      className="bg-black py-32 flex flex-col items-center-safe w-full"
      id="news"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-16 flex items-end justify-between">
          <h2
            className="font-black uppercase text-white leading-none"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              letterSpacing: "-0.02em",
            }}
          >
            NEWS
          </h2>
          <a
            href="#"
            className="text-white/40 text-xs tracking-widest uppercase hover:text-white transition-colors font-medium"
          >
            All Posts →
          </a>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-0 border border-white/10">
          {newsItems.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <div className="border-r border-white/10 last:border-r-0 group cursor-pointer">
                <div className="overflow-hidden" style={{ height: 220 }}>
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="p-6 border-t border-white/10">
                  <p className="text-white/30 text-xs tracking-widest uppercase mb-3 font-medium">
                    {item.category} · {item.date}
                  </p>
                  <h3 className="text-white font-black text-sm leading-snug tracking-wide uppercase group-hover:text-white/70 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Newsletter */}
        <Reveal delay={0.3} className="mt-16 border border-white/10 p-10">
          <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
            <div>
              <p className="text-white/30 text-xs tracking-[0.3em] uppercase mb-2 font-medium">
                Newsletter
              </p>
              <h3 className="text-white font-black uppercase text-xl tracking-tight">
                Get The AI Insights That Matter.
              </h3>
            </div>
            <div className="flex gap-0 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-white/5 border border-white/20 text-white placeholder-white/30 px-6 py-4 text-sm flex-1 md:w-72 focus:outline-none focus:border-white/50 transition-colors"
              />
              <button className="bg-white text-black font-black text-xs tracking-widest uppercase px-8 py-4 hover:bg-white/90 transition-all whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      className="bg-white py-32 flex flex-col items-center-safe w-full"
      id="faq"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-16">
          <h2
            className="font-black uppercase text-black leading-none"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              letterSpacing: "-0.02em",
            }}
          >
            FAQ
          </h2>
        </Reveal>

        <div className="border-t border-black/10">
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="border-b border-black/10">
                <button
                  className="w-full text-left py-7 flex items-center justify-between gap-6 group"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="font-black text-black uppercase text-sm tracking-widest group-hover:text-black/70 transition-colors">
                    {String(i + 1).padStart(2, "0")} — {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-2xl text-black/30 shrink-0 font-light"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="text-black/50 pb-7 max-w-2xl leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section
      className="bg-black py-32 flex flex-col items-center-safe w-full"
      id="contact"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20">
          <Reveal>
            <p className="text-white/30 text-xs tracking-[0.3em] uppercase mb-6 font-medium">
              Ready to Start?
            </p>
            <h2
              className="font-black uppercase text-white leading-none mb-8"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                letterSpacing: "-0.02em",
              }}
            >
              GET IN
              <br />
              TOUCH
            </h2>
            <p className="text-white/40 leading-relaxed max-w-sm mb-10">
              No forms that go into a void. No generic responses. You'll hear
              directly from a senior team member within one business day.
            </p>
            <div className="space-y-4">
              <p className="text-white font-medium text-sm">hello@effica.ai</p>
              <p className="text-white/40 text-sm">+1 (555) 000-0000</p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="space-y-4">
              {[
                { label: "Full Name", placeholder: "Your name", type: "text" },
                {
                  label: "Email",
                  placeholder: "your@email.com",
                  type: "email",
                },
                { label: "Company", placeholder: "Company name", type: "text" },
              ].map((field) => (
                <div key={field.label}>
                  <label className="text-white/30 text-xs tracking-widest uppercase font-medium block mb-2">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 px-5 py-4 text-sm focus:outline-none focus:border-white/40 transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="text-white/30 text-xs tracking-widest uppercase font-medium block mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your AI goals..."
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 px-5 py-4 text-sm focus:outline-none focus:border-white/40 transition-colors resize-none"
                />
              </div>
              <button className="w-full bg-white text-black font-black text-xs tracking-widest uppercase py-5 hover:bg-white/90 transition-all">
                Send Message →
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="font-black text-white text-lg tracking-widest uppercase">
          EFFICA®
        </span>
        <p className="text-white/20 text-xs tracking-widest uppercase">
          © 2025 Effica AI Studio. All rights reserved.
        </p>
        <div className="flex gap-6 text-white/30 text-xs tracking-widest uppercase">
          <a href="#" className="hover:text-white transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-white transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function EfficaLanding() {
  return (
    <main className="font-sans antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,400;0,700;0,900;1,400&family=Barlow:wght@400;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Barlow', sans-serif; }
        h1, h2, h3, h4, .font-black { font-family: 'Barlow Condensed', sans-serif; }
        ::selection { background: white; color: black; }
      `}</style>
      <Nav />
      <Hero />
      <WhyChoose />
      <FastTrack />
      <Testimonial />
      <StartSmart />
      <Team />
      <WhyUs />
      <Pricing />
      <News />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
