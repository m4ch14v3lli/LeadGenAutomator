import { motion } from "motion/react";
import { ArrowLeft, AlertTriangle, CheckCircle2, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

export default function Guide() {
  const mistakes = [
    {
      title: "Waiting More Than 5 Minutes",
      description: "The 'Golden Window' for lead conversion is 5 minutes. After that, your chances of qualifying a lead drop by 400%. Most agents wait hours, or even days.",
      solution: "Automate an instant SMS or email response to every new lead, 24/7."
    },
    {
      title: "Giving Up After One Attempt",
      description: "80% of sales require 5 follow-up attempts, yet 44% of agents give up after just one. You're leaving money on the table by being 'too polite'.",
      solution: "Build a sequence of at least 3-5 touches over the first week."
    },
    {
      title: "Using Generic, Robotic Templates",
      description: "Leads can smell a generic template from a mile away. If your follow-up feels like a mass broadcast, it goes straight to the trash.",
      solution: "Use merge tags to include their name and the specific property or area they were looking at."
    },
    {
      title: "Email-Only Follow-up",
      description: "Email open rates are plummeting. If you aren't using SMS, you're missing the channel where 98% of messages are read within 3 minutes.",
      solution: "Implement a multi-channel approach: Instant SMS followed by a value-add email."
    },
    {
      title: "The 'Sticky Note' Method",
      description: "Managing leads in your head, on paper, or in a messy inbox is a recipe for disaster. Leads fall through the cracks when there's no system.",
      solution: "Use a centralized automation engine (like n8n) to sync every lead to your CRM automatically."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <nav className="border-b border-slate-100 py-6">
        <div className="max-w-3xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <span className="font-bold text-slate-800">LeadGen<span className="text-emerald-600">Automator</span></span>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            5 Mistakes Real Estate Agents Make in Lead Follow-up
          </h1>
          <p className="text-xl text-slate-500">
            And how to fix them to double your conversion rate this month.
          </p>
        </motion.header>

        <div className="space-y-12">
          {mistakes.map((m, i) => (
            <motion.section 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center font-bold text-xl">
                  {i + 1}
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    {m.title}
                    <AlertTriangle className="w-5 h-5 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    {m.description}
                  </p>
                  <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2 text-emerald-700 font-bold uppercase text-xs tracking-wider">
                      <CheckCircle2 className="w-4 h-4" />
                      The Fix
                    </div>
                    <p className="text-emerald-900 font-medium">
                      {m.solution}
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 bg-slate-900 rounded-[2.5rem] text-white text-center space-y-8"
        >
          <h2 className="text-3xl font-bold">Stop making these mistakes.</h2>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            I can set up your entire automated follow-up system in 48 hours so you never have to worry about these mistakes again.
          </p>
          <a 
            href="https://calendly.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-500 transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            <Calendar className="w-6 h-6" />
            Book your free 15-min call
          </a>
        </motion.section>
      </main>

      <footer className="py-12 border-t border-slate-100 text-center text-slate-400 text-sm">
        <p>© 2026 LeadGen Automator. All rights reserved.</p>
      </footer>
    </div>
  );
}
