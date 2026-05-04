import React from 'react';
import { motion } from 'motion/react';
import { PROGRAMS } from '../constants';
import * as Icons from 'lucide-react';

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4"
          >
            OUR <span className="text-brand-red">PROGRAMS</span>
          </motion.h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Whether you're a beginner or an elite athlete, our diverse range of programs is designed to help you reach your peak performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMS.map((program, index) => {
            const IconComponent = (Icons as any)[program.icon];
            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 group hover:bg-brand-red transition-all duration-500 cursor-default"
              >
                <div className="bg-brand-red/20 p-4 rounded-xl w-fit mb-6 group-hover:bg-white/20 transition-colors">
                  <IconComponent className="w-8 h-8 text-brand-red group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-white">{program.title}</h3>
                <p className="text-white/50 mb-6 group-hover:text-white/80 leading-relaxed">
                  {program.description}
                </p>
                <div className="flex justify-between items-center pt-6 border-t border-white/10 group-hover:border-white/20">
                  <span className="text-sm font-bold uppercase tracking-widest group-hover:text-white">{program.duration}</span>
                  <span className="text-brand-red font-bold group-hover:text-white">{program.price}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
