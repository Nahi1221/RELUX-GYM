import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920" 
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/60 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-brand-red/20 text-brand-red px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase mb-6 border border-brand-red/30">
              Premium Fitness Experience
            </span>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tighter">
              TRAIN <span className="text-brand-red">SMART.</span><br />
              GET STRONG.<br />
              STAY RELUX.
            </h1>
            <p className="text-xl text-white/60 mb-10 leading-relaxed max-w-xl">
              Unlock your full potential with world-class trainers, state-of-the-art equipment, and a community that pushes you to be your best.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary flex items-center justify-center gap-2 group">
                Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary flex items-center justify-center gap-2">
                <Play className="w-5 h-5 fill-white" /> View Programs
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-16 flex items-center gap-12"
          >
            <div>
              <p className="text-3xl font-bold">500+</p>
              <p className="text-sm text-white/40 uppercase tracking-widest">Members</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div>
              <p className="text-3xl font-bold">20+</p>
              <p className="text-sm text-white/40 uppercase tracking-widest">Trainers</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div>
              <p className="text-3xl font-bold">15+</p>
              <p className="text-sm text-white/40 uppercase tracking-widest">Programs</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute right-[-10%] bottom-[-10%] opacity-10 pointer-events-none hidden lg:block">
        <h2 className="text-[25rem] font-black leading-none select-none">RELUX</h2>
      </div>
    </section>
  );
}
