import { motion } from "framer-motion";
import { Link } from "wouter";
import { Leaf, Activity, Cctv, Wind, ShieldCheck, Map as MapIcon, BarChart3, TrendingUp, Trophy, ArrowRight, Zap, Globe, Users, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { CollectionScene } from "@/components/layout/CollectionScene";

const impactStats = [
  { label: "Incidents Resolved", value: "1,842", sub: "across 198 BBMP wards", trend: "+12% this month", up: true },
  { label: "Avg. Resolution Time", value: "4.2h", sub: "down from 9.1h in 2023", trend: "-54% improvement", up: true },
  { label: "Citizens Engaged", value: "8,420", sub: "active civic reporters", trend: "+2,100 this quarter", up: true },
  { label: "AI Detection Accuracy", value: "94%", sub: "YOLOv8 + custom model", trend: "+6% vs baseline", up: true },
  { label: "AQI Improvement", value: "12%", sub: "30-day rolling average", trend: "Bengaluru-wide", up: true },
  { label: "Cost Savings", value: "₹4.2Cr", sub: "annual municipal savings", trend: "Predictive maintenance", up: true },
];

const solutionCards = [
  {
    title: "Waste & Sanitation",
    description: "AI-powered illegal dumping detection, overflowing bin alerts, and automated waste collection scheduling optimized by route density and predictive models.",
    icon: "🗑️",
    stat: "87% collection efficiency"
  },
  {
    title: "Environmental Health",
    description: "Hyper-local AQI monitoring across 6 stations in Bengaluru. Real-time PM2.5, PM10, O₃, NO₂ tracking with public health advisories triggered automatically.",
    icon: "🌱",
    stat: "AQI monitored every 5 min"
  },
  {
    title: "Infrastructure Safety",
    description: "Pothole detection, road damage tracking, drainage monitoring, and streetlight failure alerts — all automated with predictive failure modeling.",
    icon: "🏗️",
    stat: "65% fewer road incidents"
  },
  {
    title: "Public Safety",
    description: "Computer vision monitoring for graffiti, vandalism, loitering, and hazardous materials. Instant alerts to field teams with GPS dispatch.",
    icon: "🛡️",
    stat: "4.2h avg. resolution"
  },
  {
    title: "Civic Engagement",
    description: "Gamified citizen reporting with Civic Points, achievement badges, reward marketplace, and city-wide leaderboards to drive community participation.",
    icon: "🏆",
    stat: "8,420 active reporters"
  },
  {
    title: "Predictive Intelligence",
    description: "Machine learning models trained on 18 months of historical data across Karnataka cities to forecast waste surges, flooding risks, and pollution spikes.",
    icon: "🔮",
    stat: "87% forecast accuracy"
  },
];

export function Home() {
  return (
    <div className="night-public relative isolate min-h-screen bg-background text-slate-50 overflow-hidden font-sans selection:bg-primary/30">
      {/* Dynamic Background */}
      <div className="night-backdrop" aria-hidden="true" />

      <nav className="relative z-50 flex items-center justify-between px-6 md:px-12 py-6 border-b border-white/5 glass-panel">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg night-icon flex items-center justify-center">
            <Leaf className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">CleanCity AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#platform" className="hover:text-white transition-colors">Platform</a>
          <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
          <a href="#impact" className="hover:text-white transition-colors">Impact</a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link href="/dashboard" className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-all night-action">
            Deploy Now
          </Link>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="night-hero mx-auto grid max-w-7xl items-center gap-8 px-6 py-14 lg:grid-cols-[1fr_1.05fr] lg:px-12 lg:py-24">
          <div>
            <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-primary"><Leaf size={16} /> Civic services · Bengaluru</p>
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl xl:text-7xl">
              Cleaner streets.<br /><span className="night-title-accent">Better together.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Report a sanitation issue, view your recent reports, or open the city operations workspace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/citizen/report" className="night-action inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold">Report an issue <ArrowRight size={17} /></Link>
              <Link href="/dashboard" className="rounded-xl border border-border px-5 py-3 text-sm font-semibold hover:bg-muted">Officer dashboard</Link>
            </div>
          </div>
          <CollectionScene />
        </section>
        {/* Platform / Features Grid */}
        <section id="platform" className="py-24 px-6 md:px-12 border-t border-white/5 bg-black/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Complete Urban Intelligence</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">A unified platform integrating computer vision, IoT sensors, and predictive AI to manage city operations autonomously.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <FeatureCard icon={Cctv} title="AI Vision Network" description="Connect existing CCTV infrastructure to our neural network for real-time anomaly detection, traffic flow analysis, and security alerts." color="cyan" />
              <FeatureCard icon={Wind} title="Environmental Sensing" description="Hyper-local air quality monitoring, micro-climate tracking, and pollution forecasting with precision up to a 50-meter radius." color="emerald" />
              <FeatureCard icon={Activity} title="Predictive Maintenance" description="Machine learning models that predict infrastructure failures before they happen, optimizing city maintenance budgets by up to 34%." color="violet" />
              <FeatureCard icon={ShieldCheck} title="Automated Dispatch" description="Intelligent routing of municipal services based on severity, location, and real-time traffic conditions to ensure rapid response." color="amber" />
              <FeatureCard icon={BarChart3} title="Data-Driven Policy" description="Generate investor-grade reports and analyze long-term urban trends to support funding initiatives and smart policy decisions." color="rose" />
              <FeatureCard icon={Trophy} title="Civic Engagement" description="Gamified community reporting that turns citizens into active participants in maintaining neighborhood cleanliness and safety." color="cyan" />
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section id="solutions" className="py-24 px-6 md:px-12 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block text-xs font-mono uppercase tracking-widest text-primary mb-4">Solutions</span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Built for Every Urban Challenge</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">From garbage collection to hazardous spills — CleanCity AI handles every dimension of urban cleanliness and public safety.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {solutionCards.map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="glass-panel p-6 rounded-2xl border border-white/5 hover:bg-white/[0.03] transition-colors group"
                >
                  <div className="text-3xl mb-4">{card.icon}</div>
                  <h3 className="text-lg font-semibold mb-2 text-slate-200 group-hover:text-white transition-colors">{card.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{card.description}</p>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium">
                    <CheckCircle className="w-3 h-3" />
                    {card.stat}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link href="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all night-action">
                Explore All Solutions <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section id="impact" className="py-24 px-6 md:px-12 border-t border-white/5 bg-black/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block text-xs font-mono uppercase tracking-widest text-accent mb-4">Impact</span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Real Results Across Karnataka</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">CleanCity AI is deployed across Bengaluru with expanding presence in Mysuru, Mangaluru, and Hubballi — demonstrating measurable impact at scale.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16">
              {impactStats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  viewport={{ once: true }}
                  className="glass-panel p-6 rounded-2xl border border-white/5 text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold font-mono text-white mb-2">{stat.value}</div>
                  <div className="text-sm font-semibold text-slate-200 mb-1">{stat.label}</div>
                  <div className="text-xs text-slate-500 mb-3">{stat.sub}</div>
                  <div className="inline-flex items-center gap-1 text-xs text-emerald-400">
                    <TrendingUp className="w-3 h-3" />
                    {stat.trend}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* City rollout */}
            <div className="glass-panel rounded-2xl border border-white/5 p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Globe className="w-5 h-5 text-primary" />
                    <h3 className="text-xl font-bold">Deployed Across India</h3>
                  </div>
                  <p className="text-slate-400 text-sm max-w-lg">Starting with Bengaluru, CleanCity AI is expanding to all major Karnataka cities and demonstrating a replicable model for smart governance nationwide.</p>
                </div>
                <div className="grid grid-cols-2 gap-4 shrink-0">
                  {[
                    { city: "Bengaluru", state: "Karnataka", status: "Live", cameras: 12 },
                    { city: "Mysuru", state: "Karnataka", status: "Pilot", cameras: 4 },
                    { city: "Mangaluru", state: "Karnataka", status: "Onboarding", cameras: 0 },
                    { city: "Mumbai", state: "Maharashtra", status: "Trial", cameras: 3 },
                  ].map((city, i) => (
                    <div key={i} className="bg-white/5 rounded-lg p-3 border border-white/5">
                      <div className="font-semibold text-sm text-foreground">{city.city}</div>
                      <div className="text-xs text-slate-500 mb-2">{city.state}</div>
                      <div className={cn(
                        "inline-block text-[10px] px-2 py-0.5 rounded-full font-medium",
                        city.status === 'Live' ? "bg-emerald-500/20 text-emerald-400" :
                        city.status === 'Pilot' ? "bg-primary/20 text-primary" :
                        city.status === 'Trial' ? "bg-violet-500/20 text-violet-400" :
                        "bg-slate-500/20 text-slate-400"
                      )}>
                        {city.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link href="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 hover:border-white/40 text-white font-semibold transition-all hover:bg-white/5">
                <Users className="w-5 h-5" />
                Join 8,420+ Civic Champions
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 md:px-12 border-t border-white/10 bg-black/40 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-5 h-5 text-primary" />
                <span className="font-bold text-white">CleanCity AI</span>
              </div>
              <p className="text-slate-500 text-xs leading-relaxed">The Operating System for Smart Cities. By Urbanova Technologies, Bengaluru.</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Platform</h4>
              <div className="space-y-2">
                <Link href="/platform" className="block text-sm text-slate-500 hover:text-white transition-colors">Features</Link>
                <Link href="/solutions" className="block text-sm text-slate-500 hover:text-white transition-colors">Solutions</Link>
                <Link href="/impact" className="block text-sm text-slate-500 hover:text-white transition-colors">Impact</Link>
                <Link href="/dashboard" className="block text-sm text-slate-500 hover:text-white transition-colors">Dashboard</Link>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Company</h4>
              <div className="space-y-2">
                <Link href="/contact" className="block text-sm text-slate-500 hover:text-white transition-colors">Contact</Link>
                <Link href="/security" className="block text-sm text-slate-500 hover:text-white transition-colors">Security</Link>
                <a href="#impact" className="block text-sm text-slate-500 hover:text-white transition-colors">Careers</a>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Legal</h4>
              <div className="space-y-2">
                <Link href="/privacy" className="block text-sm text-slate-500 hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="block text-sm text-slate-500 hover:text-white transition-colors">Terms & Conditions</Link>
                <Link href="/security" className="block text-sm text-slate-500 hover:text-white transition-colors">Security Policy</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Zap className="w-3 h-3 text-primary" />
              Powered by ARIA — Adaptive Resource Intelligence v4.0
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, color }: { icon: any, title: string, description: string, color: 'cyan' | 'emerald' | 'violet' | 'amber' | 'rose' }) {
  const colorMap = {
    cyan: "text-cyan-400 bg-cyan-400/10",
    emerald: "text-emerald-400 bg-emerald-400/10",
    violet: "text-violet-400 bg-violet-400/10",
    amber: "text-amber-400 bg-amber-400/10",
    rose: "text-rose-400 bg-rose-400/10"
  };
  return (
    <div className="glass-panel p-8 rounded-2xl border border-white/5 hover:bg-white/[0.03] transition-colors group cursor-default">
      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6 night-icon", colorMap[color])}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-semibold mb-3 group-hover:text-white text-slate-200 transition-colors">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
    </div>
  );
}
