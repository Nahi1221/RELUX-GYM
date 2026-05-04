import React from 'react';
import { motion } from 'motion/react';
import { TRAINERS } from '../constants';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

interface TrainersProps {
  onBook: (trainerName: string) => void;
}

export default function Trainers({ onBook }: TrainersProps) {
  return (
    <section id="trainers" className="py-24 bg-brand-black/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-4"
            >
              EXPERT <span className="text-brand-red">TRAINERS</span>
            </motion.h2>
            <p className="text-white/50 max-w-xl">
              Our certified professionals are here to guide, motivate, and push you beyond your limits.
            </p>
          </div>
          <button className="btn-secondary">View All Trainers</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAINERS.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl bg-white/5"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500 group-hover:-translate-y-2">
                <span className="text-brand-red text-xs font-bold uppercase tracking-widest mb-2 block">
                  {trainer.specialization} • {trainer.experience}
                </span>
                <h3 className="text-3xl font-bold mb-4">{trainer.name}</h3>
                
                <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-4">
                    <Instagram className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
                    <Twitter className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
                    <Linkedin className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
                  </div>
                  <button 
                    onClick={() => onBook(trainer.name)}
                    className="bg-white text-brand-black px-4 py-2 rounded-full text-sm font-bold hover:bg-brand-red hover:text-white transition-colors"
                  >
                    Book Session
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
