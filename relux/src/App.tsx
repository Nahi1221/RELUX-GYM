/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Trainers from './components/Trainers';
import Pricing from './components/Pricing';
import BMICalculator from './components/BMICalculator';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState('');

  const handleBookTrainer = (trainerName: string) => {
    setSelectedTrainer(trainerName);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        <section id="why-us" className="py-24 bg-brand-black border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <h3 className="text-5xl font-black text-brand-red mb-2">24/7</h3>
                <p className="text-xl font-bold mb-2">Access Anytime</p>
                <p className="text-white/40">Train whenever you want with our round-the-clock facilities.</p>
              </div>
              <div className="text-center">
                <h3 className="text-5xl font-black text-brand-red mb-2">100+</h3>
                <p className="text-xl font-bold mb-2">Modern Machines</p>
                <p className="text-white/40">The latest equipment from top brands to ensure your safety and results.</p>
              </div>
              <div className="text-center">
                <h3 className="text-5xl font-black text-brand-red mb-2">FREE</h3>
                <p className="text-xl font-bold mb-2">WiFi & Parking</p>
                <p className="text-white/40">Enjoy seamless connectivity and stress-free parking every visit.</p>
              </div>
            </div>
          </div>
        </section>

        <Programs />
        <Trainers onBook={handleBookTrainer} />
        <BMICalculator />
        <Pricing />
        
        {/* Gallery Preview */}
        <section className="py-24 bg-brand-black overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end">
            <h2 className="text-4xl md:text-5xl font-black">OUR <span className="text-brand-red">SPACE</span></h2>
            <button className="text-brand-red font-bold hover:underline">View Full Gallery</button>
          </div>
          <div className="flex gap-6 animate-scroll">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
                <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800" alt="Gym 1" className="rounded-3xl aspect-square object-cover" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=800" alt="Gym 2" className="rounded-3xl aspect-square object-cover" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=800" alt="Gym 3" className="rounded-3xl aspect-square object-cover" referrerPolicy="no-referrer" />
                <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=800" alt="Gym 4" className="rounded-3xl aspect-square object-cover" referrerPolicy="no-referrer" />
             </div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        trainerName={selectedTrainer}
      />
    </div>
  );
}
