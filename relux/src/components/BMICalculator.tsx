import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator } from 'lucide-react';

export default function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [status, setStatus] = useState('');

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    if (weight && height) {
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      const result = w / (h * h);
      setBmi(parseFloat(result.toFixed(1)));
      
      if (result < 18.5) setStatus('Underweight');
      else if (result < 25) setStatus('Healthy Weight');
      else if (result < 30) setStatus('Overweight');
      else setStatus('Obese');
    }
  };

  return (
    <section className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-card overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 lg:p-20 bg-brand-red text-white">
            <h2 className="text-4xl md:text-5xl font-black mb-6">BMI CALCULATOR</h2>
            <p className="text-white/80 mb-10 text-lg">
              The Body Mass Index (BMI) is a measure of body fat based on height and weight that applies to adult men and women.
            </p>
            
            <form onSubmit={calculateBMI} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="70"
                    className="w-full bg-white/20 border border-white/30 rounded-2xl p-4 text-white placeholder:text-white/50 focus:bg-white/30 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Height (cm)</label>
                  <input 
                    type="number" 
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="175"
                    className="w-full bg-white/20 border border-white/30 rounded-2xl p-4 text-white placeholder:text-white/50 focus:bg-white/30 outline-none transition-all"
                  />
                </div>
              </div>
              <button type="submit" className="w-full bg-white text-brand-red py-4 rounded-2xl font-bold hover:bg-white/90 transition-all flex items-center justify-center gap-2">
                <Calculator className="w-5 h-5" /> Calculate Now
              </button>
            </form>
          </div>

          <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center items-center text-center">
            {bmi ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <p className="text-white/40 uppercase font-bold tracking-[0.2em]">Your Result</p>
                <h3 className="text-8xl font-black text-brand-red">{bmi}</h3>
                <p className="text-2xl font-bold">{status}</p>
                <div className="pt-8 border-t border-white/10">
                  <p className="text-white/50">
                    {status === 'Healthy Weight' 
                      ? "Great job! Keep maintaining your healthy lifestyle." 
                      : "Consider consulting our trainers for a personalized plan."}
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="space-y-4">
                <div className="bg-white/5 p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                  <Calculator className="w-10 h-10 text-white/20" />
                </div>
                <h3 className="text-2xl font-bold">Ready to check?</h3>
                <p className="text-white/40">Enter your details to see your BMI score.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
