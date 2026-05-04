import React from 'react';
import { motion } from 'motion/react';
import { PRICING_PLANS } from '../constants';
import { Check } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            MEMBERSHIP <span className="text-brand-red">PLANS</span>
          </motion.h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Choose the perfect plan that fits your lifestyle and fitness goals. No hidden fees, just results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-10 rounded-3xl border ${plan.recommended ? 'bg-brand-red border-brand-red shadow-2xl shadow-brand-red/20 scale-105 z-10' : 'bg-white/5 border-white/10'}`}
            >
              {plan.recommended && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-brand-red px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </span>
              )}
              
              <h3 className={`text-xl font-bold mb-2 ${plan.recommended ? 'text-white' : 'text-white/60'}`}>{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-black">${plan.price}</span>
                <span className={`text-sm ${plan.recommended ? 'text-white/80' : 'text-white/40'}`}>/{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className={`p-1 rounded-full ${plan.recommended ? 'bg-white/20' : 'bg-brand-red/20'}`}>
                      <Check className={`w-4 h-4 ${plan.recommended ? 'text-white' : 'text-brand-red'}`} />
                    </div>
                    <span className={plan.recommended ? 'text-white/90' : 'text-white/70'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.recommended ? 'bg-white text-brand-red hover:bg-white/90' : 'bg-brand-red text-white hover:bg-brand-red-hover'}`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
