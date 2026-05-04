import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2">
              <div className="bg-brand-red p-2 rounded-lg">
                <Dumbbell className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tighter text-white">RELUX<span className="text-brand-red">GYM</span></span>
            </a>
            <p className="text-white/40 leading-relaxed">
              Premium fitness destination dedicated to helping you achieve your physical and mental peak. Join the Relux movement today.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-brand-red transition-colors group">
                <Instagram className="w-5 h-5 text-white/60 group-hover:text-white" />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-brand-red transition-colors group">
                <Twitter className="w-5 h-5 text-white/60 group-hover:text-white" />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-brand-red transition-colors group">
                <Facebook className="w-5 h-5 text-white/60 group-hover:text-white" />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-brand-red transition-colors group">
                <Youtube className="w-5 h-5 text-white/60 group-hover:text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/40 hover:text-brand-red transition-colors">Home</a></li>
              <li><a href="#programs" className="text-white/40 hover:text-brand-red transition-colors">Programs</a></li>
              <li><a href="#trainers" className="text-white/40 hover:text-brand-red transition-colors">Trainers</a></li>
              <li><a href="#pricing" className="text-white/40 hover:text-brand-red transition-colors">Membership</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/40 hover:text-brand-red transition-colors">Help Center</a></li>
              <li><a href="#" className="text-white/40 hover:text-brand-red transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/40 hover:text-brand-red transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-white/40 hover:text-brand-red transition-colors">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Newsletter</h4>
            <p className="text-white/40 mb-6">Subscribe to get fitness tips and exclusive offers.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email"
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 pr-12 text-white outline-none focus:border-brand-red transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-brand-red text-white px-4 rounded-xl hover:bg-brand-red-hover transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-sm">
            © 2026 Relux Gym. All rights reserved.
          </p>
          <div className="flex gap-8">
            <span className="text-white/20 text-sm">Designed with Passion</span>
            <span className="text-white/20 text-sm">Built for Results</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
