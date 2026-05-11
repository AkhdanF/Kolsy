/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Wallet, 
  ArrowUpRight, 
  Target, 
  Bell, 
  Sparkles, 
  PieChart as ChartIcon, 
  Smartphone, 
  Download,
  Apple,
  Play,
  CheckCircle2,
  Menu,
  X,
  Instagram,
  Twitter,
  ChevronRight,
  TrendingUp,
  CreditCard,
  DollarSign
} from 'lucide-react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from './lib/utils';

// --- Mock Data ---
const CHART_DATA = [
  { name: 'Mon', spent: 45 },
  { name: 'Tue', spent: 30 },
  { name: 'Wed', spent: 85 },
  { name: 'Thu', spent: 25 },
  { name: 'Fri', spent: 110 },
  { name: 'Sat', spent: 90 },
  { name: 'Sun', spent: 65 },
];

const FEATURES = [
  {
    title: "Daily Tracking",
    description: "Scan receipts or log expenses in seconds. No more 'Where did my money go?' moments.",
    icon: Wallet,
    color: "bg-sky-blue/20 text-sky-blue",
  },
  {
    title: "Vibe Check (Reminders)",
    description: "Friendly nudges when you're close to your limit. We won't judge, but we will help.",
    icon: Bell,
    color: "bg-yellow-accent/20 text-yellow-accent",
  },
  {
    title: "Savings Goals",
    description: "Save for that festival ticket or new tech with automated round-ups.",
    icon: Target,
    color: "bg-emerald-400/20 text-emerald-400",
  },
  {
    title: "AI Reality Check",
    description: "Personalized insights on your spending habits powered by smart AI.",
    icon: Sparkles,
    color: "bg-purple-400/20 text-purple-400",
  },
];

const TIPS = [
  { emoji: "☕", text: "Coffee at home = $$$", color: "bg-orange-100" },
  { emoji: "🚆", text: "Student pass is your BFF", color: "bg-blue-100" },
  { emoji: "🥗", text: "Meal prep > Meal delivery", color: "bg-green-100" },
  { emoji: "🛒", text: "Wait 24h before buying", color: "bg-purple-100" },
];

const TESTIMONIALS = [
  {
    name: "Alex, 21",
    role: "Computer Science Student",
    content: "KOSLY literally saved my bank account. Best app UI ever.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    color: "bg-sky-blue/10",
  },
  {
    name: "Mia, 19",
    role: "Art Student",
    content: "The aesthetic is 10/10. Tracking money doesn't feel like a chore anymore.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mia",
    color: "bg-yellow-accent/10",
  },
  {
    name: "Riley, 23",
    role: "Freelance Designer",
    content: "The AI tips are actually helpful, not just annoying notifications.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Riley",
    color: "bg-emerald-400/10",
  },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-3xl px-6 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-navy-dark rounded-xl flex items-center justify-center text-yellow-accent">
            <Wallet size={24} />
          </div>
          <span className="font-display font-extrabold text-2xl tracking-tighter text-navy-dark">KOSLY</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium">
          {['Features', 'Analytics', 'Tips', 'Testimonials'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-sky-blue transition-colors">{link}</a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden sm:block px-5 py-2.5 bg-navy-dark text-white rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all text-sm">
            Get Started
          </button>
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 glass rounded-3xl p-6 shadow-xl flex flex-col gap-4 md:hidden"
          >
            {['Features', 'Analytics', 'Tips', 'Testimonials'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                className="text-lg font-bold py-2 border-b border-navy-dark/5"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </a>
            ))}
            <button className="w-full py-4 bg-navy-dark text-white rounded-2xl font-bold mt-2">
              Download Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeader = ({ title, subtitle, center = false }: { title: string, subtitle: string, center?: boolean }) => (
  <div className={cn("mb-12", center && "text-center")}>
    <motion.span 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-sky-blue font-bold uppercase tracking-widest text-sm"
    >
      {title}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-3xl md:text-5xl font-display font-extrabold mt-2 text-navy-dark leading-tight"
    >
      {subtitle}
    </motion.h2>
  </div>
);

const FloatingCard = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial={{ y: 20, opacity: 0 }}
    animate={{ y: [0, -10, 0], opacity: 1 }}
    transition={{ 
      y: { repeat: Infinity, duration: 4, ease: "easeInOut", delay },
      opacity: { duration: 0.5, delay: 0.2 + delay * 0.1 }
    }}
    className={cn("glass p-4 rounded-2xl shadow-xl", className)}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="bg-sky-blue relative min-h-screen overflow-x-hidden">
      <div className="mesh-bg fixed inset-0 z-0 pointer-events-none" />
      
      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full font-bold text-xs uppercase tracking-widest mb-8 border border-white/40"
              >
                <Sparkles size={14} className="text-yellow-accent" />
                <span>✨ Smart Spending only</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-6xl md:text-8xl font-display font-black text-navy-dark leading-[0.85] tracking-tight mb-8"
              >
                Track cash, <br />
                <span className="text-white drop-shadow-sm">keep your vibe.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl text-navy-dark/80 mb-12 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium"
              >
                Budgeting shouldn't be a vibe-kill. KOSLY makes managing your student life feel like scrolling your feed.
              </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <button className="w-full sm:w-auto px-8 py-4 bg-navy-dark text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-navy-dark/20">
                <Apple size={20} />
                App Store
              </button>
              <button className="w-full sm:w-auto px-8 py-4 glass text-navy-dark rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-transform">
                <Play size={20} />
                Google Play
              </button>
            </motion.div>
          </div>

          <div className="relative flex justify-center py-10 lg:py-0">
            {/* Phone Mockup Container */}
            <motion.div
              initial={{ rotate: -5, y: 50, opacity: 0 }}
              animate={{ rotate: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-[280px] h-[580px] bg-navy-dark rounded-[3rem] border-[8px] border-navy-dark shadow-2xl overflow-hidden p-2"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-navy-dark rounded-b-2xl z-20" />
              <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden flex flex-col">
                <div className="bg-sky-blue p-6 pb-12 rounded-b-[2rem]">
                  <div className="flex justify-between items-center text-white mb-6">
                    <div className="w-8 h-8 rounded-full bg-white/20" />
                    <Bell size={20} />
                  </div>
                  <p className="text-white/80 text-sm font-medium">Weekly Spend</p>
                  <h3 className="text-3xl font-display font-extrabold text-white mt-1">$420.69</h3>
                </div>
                
                <div className="px-5 -mt-6">
                  <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-bold text-sm">Monthly Goal</span>
                      <span className="text-xs font-bold text-sky-blue">75%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-yellow-accent" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-500"><Sparkles size={18} /></div>
                        <div>
                          <p className="font-bold text-xs">Coffee Shop</p>
                          <p className="text-[10px] text-slate-400">12:30 PM</p>
                        </div>
                      </div>
                      <span className="font-bold text-xs text-red-500">-$5.50</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-500"><TrendingUp size={18} /></div>
                        <div>
                          <p className="font-bold text-xs">Crypto Earn</p>
                          <p className="text-[10px] text-slate-400">Yesterday</p>
                        </div>
                      </div>
                      <span className="font-bold text-xs text-emerald-500">+$12.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating UI Elements */}
            <FloatingCard className="absolute top-20 -left-10 lg:-left-20 w-44" delay={0}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400">SAVINGS</p>
                  <p className="text-lg font-extrabold">+$1,200</p>
                </div>
              </div>
            </FloatingCard>

            <FloatingCard className="absolute bottom-40 -right-4 lg:-right-16 w-48" delay={1}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-accent text-navy-dark rounded-xl flex items-center justify-center">
                   <Bell size={20} />
                </div>
                <div>
                  <p className="font-bold text-xs">Spent too much?</p>
                  <p className="text-[10px] text-slate-500">Keep it up, you got this!</p>
                </div>
              </div>
            </FloatingCard>

            <FloatingCard className="absolute top-1/2 -right-8 w-12 h-12 flex items-center justify-center p-0 rounded-full" delay={0.5}>
               <Sparkles className="text-yellow-accent" />
            </FloatingCard>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Features" 
            subtitle="Everything you need to level up your finances." 
            center
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2.5rem] glass flex flex-col h-full"
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", feature.color)}>
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-display font-extrabold mb-4">{feature.title}</h3>
                <p className="text-navy-dark/70 leading-relaxed flex-grow">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section id="analytics" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-[3rem]"
              >
                <div className="flex items-center justify-between mb-8 cursor-default">
                  <div>
                    <h3 className="text-2xl font-display font-extrabold">Weekly Spending</h3>
                    <p className="text-navy-dark/50 font-medium">Trends this week</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="px-3 py-1 bg-sky-blue/10 text-sky-blue text-xs font-bold rounded-lg border border-sky-blue/20">Last Week</div>
                    <div className="px-3 py-1 bg-navy-dark text-white text-xs font-bold rounded-lg shadow-lg">This Week</div>
                  </div>
                </div>

                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={CHART_DATA}>
                      <defs>
                        <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#60A5FA" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#60A5FA" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#94A3B8', fontSize: 12, fontWeight: 600 }}
                        dy={10}
                      />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="spent" 
                        stroke="#60A5FA" 
                        strokeWidth={4}
                        fillOpacity={1} 
                        fill="url(#colorSpent)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="p-4 bg-emerald-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-1">Max Savings</p>
                    <p className="text-xl font-extrabold text-navy-dark">$24.50</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-2xl">
                    <p className="text-[10px] font-bold text-orange-600 uppercase tracking-wider mb-1">Top Spend</p>
                    <p className="text-xl font-extrabold text-navy-dark">Food & Drink</p>
                  </div>
                </div>
              </motion.div>
              
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-accent rounded-full -z-10 blur-xl opacity-50" />
            </div>

            <div className="order-1 lg:order-2">
              <SectionHeader 
                title="Analytics" 
                subtitle="Visualize your spending like never before." 
              />
              <p className="text-navy-dark/70 text-lg leading-relaxed mb-8">
                Get high-fidelity insights into your cash flow. We break down your habits into easy-to-digest
                visuals, so you can spend smarter without the headache.
              </p>
              <ul className="space-y-4">
                {[
                  "Detailed category breakdowns",
                  "Weekly vs Monthly comparisons",
                  "Subscription leakage detection",
                  "Real-time balance updates"
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-3 font-bold text-navy-dark/80"
                  >
                    <div className="w-6 h-6 rounded-full bg-sky-blue/20 flex items-center justify-center text-sky-blue">
                      <CheckCircle2 size={16} />
                    </div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Saving Tips Section */}
      <section id="tips" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <SectionHeader 
            title="Gen-Z Insights" 
            subtitle="Budgeting is a mood. Own it." 
            center
          />
          
          <div className="flex flex-wrap justify-center gap-6 mt-4">
            {TIPS.map((tip, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, type: "spring" }}
                whileHover={{ scale: 1.05, rotate: idx % 2 === 0 ? 3 : -3 }}
                className={cn("p-6 rounded-[2rem] flex flex-col items-center text-center w-full sm:w-64 gap-4", tip.color)}
              >
                <div className="text-5xl">{tip.emoji}</div>
                <p className="font-display font-extrabold text-navy-dark text-lg leading-tight">{tip.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Showcase */}
      <section className="py-24 px-6 bg-navy-dark text-white rounded-[4rem] mx-6 my-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-blue/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-extrabold mb-6">Built for your aesthetic.</h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg italic">"Imagine an expense tracker that doesn't look like an Excel sheet." - Us</p>
          </div>

          <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-8 pb-8 md:pb-0 hide-scrollbar snap-x snap-mandatory">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                whileHover={{ y: -20 }}
                className="min-w-[85vw] md:min-w-0 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-1 h-[500px] overflow-hidden snap-center"
              >
                <div className="bg-white/10 rounded-[2.5rem] h-full w-full flex items-center justify-center p-8">
                   <div className="text-center">
                      <div className="w-16 h-16 bg-white/10 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                        {i === 1 ? <ChartIcon size={32} /> : i === 2 ? <CreditCard size={32} /> : <DollarSign size={32} />}
                      </div>
                      <h4 className="text-2xl font-display font-extrabold mb-4">
                        {i === 1 ? 'Pulse Check' : i === 2 ? 'Card Link' : 'Quick Splurge'}
                      </h4>
                      <p className="text-white/40 text-sm leading-relaxed">
                        {i === 1 ? 'Real-time monitoring of your financial vibes.' : i === 2 ? 'Connect your bank accounts securely in one tap.' : 'Log your treats before you forget how much they cost.'}
                      </p>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <SectionHeader 
            title="Testimonials" 
            subtitle="What the squad is saying." 
            center
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={cn("p-8 rounded-[3rem] border border-navy-dark/5", t.color)}
              >
                <div className="flex items-center gap-4 mb-6">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white bg-white" />
                  <div>
                    <h4 className="font-bold text-navy-dark">{t.name}</h4>
                    <p className="text-xs font-semibold text-navy-dark/50 uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
                <p className="text-lg font-medium text-navy-dark/80 leading-relaxed italic">"{t.content}"</p>
                <div className="flex gap-1 mt-6 text-yellow-accent">
                    {[...Array(5)].map((_, i) => <Sparkles size={14} fill="currentColor" key={i} />)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-6 bg-yellow-accent relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/30 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-navy-dark/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-extrabold text-navy-dark mb-8">
              Don't be <br /> money-broke.
            </h2>
            <p className="text-xl md:text-2xl text-navy-dark font-medium mb-12 opacity-80">
              Join 50,000+ students taking control of their future. <br />
              KOSLY is 100% free for students.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <button className="group w-full sm:w-auto px-10 py-5 bg-navy-dark text-white rounded-3xl font-bold flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all text-lg shadow-xl shadow-navy-dark/30">
                <Download size={24} />
                Get KOSLY Now
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            <div className="mt-12 flex justify-center gap-8 text-navy-dark/40">
              <Instagram size={28} className="hover:text-navy-dark cursor-pointer transition-colors" />
              <Twitter size={28} className="hover:text-navy-dark cursor-pointer transition-colors" />
              <div className="flex items-center gap-2 font-bold select-none">
                <CheckCircle2 size={24} />
                <span>Verified Fresh</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 glass mt-12 rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-navy-dark rounded-lg flex items-center justify-center text-yellow-accent">
              <Wallet size={18} />
            </div>
            <span className="font-display font-extrabold text-xl tracking-tighter text-navy-dark">KOSLY</span>
          </div>
          
          <p className="text-slate-400 font-medium text-sm">
            © 2026 KOSLY Inc. Made with vibes for Gen Z.
          </p>
          
          <div className="flex gap-6 text-sm font-bold text-navy-dark/60">
            <a href="#" className="hover:text-navy-dark transition-colors">Privacy</a>
            <a href="#" className="hover:text-navy-dark transition-colors">Terms</a>
            <a href="#" className="hover:text-navy-dark transition-colors">Safety</a>
          </div>
        </div>
      </footer>
    </div>
  </div>
);
}
