'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  Shield,
  Globe,
  Layout,
  Code2,
  Database,
  FastForward,
  Server
} from 'lucide-react';

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-lg">TI</div>
            <span className="font-bold text-xl tracking-tight">TaskIQ</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#features" className="hover:text-blue-500 transition-colors">Features</a>
            <Link href="/contact" className="hover:text-blue-500 transition-colors">Contact</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/signin">
              <Button variant="ghost" className="text-white/70 hover:text-white">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full" />
          </div>

          <div className="max-w-7xl mx-auto px-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                Task Management System <br />
                <span className="text-gradient">TaskIQ</span>
              </h1>
              <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
                Plan, track, and complete tasks with intelligent suggestions and real-time sync across devices.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/25">
                    Start Building Free <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <div className="flex items-center -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#121212] bg-zinc-800 flex items-center justify-center text-[10px] font-bold">U{i}</div>
                  ))}
                  <span className="pl-4 text-sm text-white/40">Trusted by 2,000+ developers</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="features" className="py-24 border-y border-white/5 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold text-blue-500 tracking-wider uppercase mb-3">Tech Stack</h2>
              <p className="text-3xl font-bold">Built for Speed and Reliability</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {[
                { name: 'Next.js', icon: <Globe className="h-6 w-6" />, desc: 'Framework' },
                { name: 'FastAPI', icon: <Server className="h-6 w-6" />, desc: 'Backend' },
                { name: 'Neon', icon: <Database className="h-6 w-6" />, desc: 'Database' },
                { name: 'Tailwind', icon: <Layout className="h-6 w-6" />, desc: 'Styling' }
              ].map((tech) => (
                <div key={tech.name} className="p-6 rounded-2xl glass hover:border-white/20 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center mb-4 text-blue-500 group-hover:scale-110 transition-transform">
                    {tech.icon}
                  </div>
                  <h3 className="font-bold mb-1">{tech.name}</h3>
                  <p className="text-sm text-white/40">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-32">
          <div className="max-w-4xl mx-auto px-4">
            <div className="glass p-12 rounded-3xl text-center relative overflow-hidden">
               <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/20 blur-[80px] rounded-full" />
               <h2 className="text-4xl font-bold mb-6">Ready to accelerate your workflow?</h2>
               <p className="text-white/60 mb-10 text-lg">Join the future of task management and start shipping faster today.</p>
               <Link href="/signup">
                  <Button size="lg" className="h-14 px-10 bg-white text-black hover:bg-zinc-200 transition-colors">
                    Get Started for Free
                  </Button>
               </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center font-bold text-xs">TI</div>
                <span className="font-bold tracking-tight">TaskIQ</span>
              </div>
              <p className="text-sm text-white/40 max-w-sm">
                Creating tools that empower developers to do their best work.
                Focus on the code, we'll handle the flow.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm">Product</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">API Docs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm">Company</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-xs text-white/40">
            <p>© 2026 TaskIQ All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-white">Twitter</Link>
              <Link href="#" className="hover:text-white">Github</Link>
              <Link href="#" className="hover:text-white">Discord</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
