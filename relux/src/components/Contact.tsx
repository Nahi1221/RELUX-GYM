import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-brand-black/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-8"
            >
              GET IN <span className="text-brand-red">TOUCH</span>
            </motion.h2>
            <p className="text-white/50 mb-12 text-lg">
              Have questions about our memberships or programs? Our team is here to help you start your fitness journey.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="bg-brand-red/10 p-4 rounded-2xl group-hover:bg-brand-red transition-colors">
                  <Phone className="w-6 h-6 text-brand-red group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Call Us</p>
                  <p className="text-xl font-bold">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="bg-brand-red/10 p-4 rounded-2xl group-hover:bg-brand-red transition-colors">
                  <Mail className="w-6 h-6 text-brand-red group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Email Us</p>
                  <p className="text-xl font-bold">hello@reluxgym.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="bg-brand-red/10 p-4 rounded-2xl group-hover:bg-brand-red transition-colors">
                  <MapPin className="w-6 h-6 text-brand-red group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Location</p>
                  <p className="text-xl font-bold">123 Fitness Ave, New York, NY</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-white/60 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brand-red outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-white/60 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brand-red outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-white/60 mb-2">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brand-red outline-none transition-all appearance-none">
                  <option className="bg-brand-black">Membership Inquiry</option>
                  <option className="bg-brand-black">Personal Training</option>
                  <option className="bg-brand-black">Feedback</option>
                  <option className="bg-brand-black">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-white/60 mb-2">Message</label>
                <textarea 
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brand-red outline-none transition-all resize-none"
                />
              </div>
              <button className="btn-primary w-full flex items-center justify-center gap-2">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
