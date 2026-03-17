/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { CheckCircle2, Calendar, Zap, Clock, Mail, ShieldCheck } from "lucide-react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Guide from "./pages/Guide";

function Home() {
  const calendlyUrl = "https://calendly.com"; // Placeholder for user's Calendly

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation - Simple & Clean */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="font-bold text-xl tracking-tight text-slate-800">LeadGen<span className="text-emerald-600">Automator</span></Link>
          <a 
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            Book Call
          </a>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto space-y-24">
          
          {/* Section 1: Headline */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              I build automated lead follow-up systems for real estate agents
            </h1>
          </motion.section>

          {/* Section 2: The Problem */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm"
          >
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1 space-y-4">
                <h2 className="text-2xl font-semibold text-slate-800 flex items-center gap-2">
                  <Zap className="text-emerald-500 w-6 h-6" />
                  The Speed-to-Lead Problem
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Most realtors lose leads because they follow up too slowly. I automate the entire process so new leads get a response in <span className="text-emerald-600 font-semibold">under 5 minutes, 24/7</span>.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Every minute of delay is a missed opportunity and wasted marketing spend that your competitors are ready to capitalize on. In today's market, speed isn't just an advantage—it's a necessity for survival.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Section 3: Proof (n8n Demo) */}
          <motion.section 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-2xl bg-slate-900 aspect-video group">
              <img 
                src="https://picsum.photos/seed/automation/1200/800" 
                alt="n8n Workflow Demo" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full text-white font-medium flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  n8n Automation Engine Running
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-slate-500 italic">
              A peek into the custom n8n workflows that power your lead follow-up.
            </p>
          </motion.section>

          {/* Section 4: What They Get */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-bold text-center">What you get</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { icon: Clock, text: "Automated lead response" },
                { icon: Mail, text: "3-email follow-up sequence" },
                { icon: Zap, text: "Set up in 48 hours" },
                { icon: ShieldCheck, text: "One-time fee of $350" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-emerald-200 transition-colors">
                  <div className="bg-emerald-50 p-3 rounded-xl">
                    <item.icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <span className="font-medium text-slate-700">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Section 5: CTA */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center pt-12"
          >
            <div className="bg-emerald-600 rounded-[2.5rem] p-12 md:p-20 text-white space-y-8 shadow-xl shadow-emerald-200">
              <h2 className="text-3xl md:text-5xl font-bold">Ready to never miss a lead again?</h2>
              <p className="text-emerald-50/80 text-lg max-w-xl mx-auto">
                Stop letting commissions slip through the cracks. Let's build your automated follow-up system today.
              </p>
              <div className="flex flex-col items-center gap-6">
                <a 
                  href={calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-emerald-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-all hover:scale-105 active:scale-95 shadow-lg"
                >
                  <Calendar className="w-6 h-6" />
                  Book a free 15-min call
                </a>
                
                <Link 
                  to="/guide" 
                  className="text-emerald-100 hover:text-white transition-colors text-sm font-medium underline underline-offset-4 decoration-emerald-300/50 hover:decoration-white"
                >
                  Download Free Guide: 5 Mistakes Real Estate Agents Make in Lead Follow-up
                </Link>
              </div>
              <p className="text-emerald-200 text-sm font-medium">
                No monthly fees. Just results.
              </p>
            </div>
          </motion.section>

        </div>
      </main>

      <footer className="py-12 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© 2026 LeadGen Automator. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-800">Privacy Policy</a>
            <a href="#" className="hover:text-slate-800">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guide" element={<Guide />} />
      </Routes>
    </BrowserRouter>
  );
}
