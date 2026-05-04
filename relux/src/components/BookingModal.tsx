import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, CheckCircle2 } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  trainerName: string;
}

export default function BookingModal({ isOpen, onClose, trainerName }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleClose = () => {
    setStep(1);
    setDate('');
    setTime('');
    onClose();
  };

  const timeSlots = ['08:00 AM', '10:00 AM', '01:00 PM', '03:00 PM', '05:00 PM', '07:00 PM'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-brand-black/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-brand-black border border-white/10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold">Book Session</h3>
                <button onClick={handleClose} className="text-white/40 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl mb-6">
                    <div className="bg-brand-red p-3 rounded-xl">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest">Selected Trainer</p>
                      <p className="text-lg font-bold">{trainerName}</p>
                    </div>
                  </div>
                  
                  <label className="block text-sm font-bold text-white/60 mb-2">Select Date</label>
                  <input 
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-brand-red outline-none mb-8"
                  />
                  
                  <button 
                    disabled={!date}
                    onClick={handleNext}
                    className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                  <label className="block text-sm font-bold text-white/60 mb-4">Available Time Slots</label>
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setTime(slot)}
                        className={`p-4 rounded-2xl border transition-all font-bold ${time === slot ? 'bg-brand-red border-brand-red text-white' : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'}`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
                    <button 
                      disabled={!time}
                      onClick={handleNext}
                      className="btn-primary flex-1 disabled:opacity-50"
                    >
                      Confirm
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="bg-brand-red/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-brand-red" />
                  </div>
                  <h4 className="text-3xl font-bold mb-2">Booking Confirmed!</h4>
                  <p className="text-white/50 mb-8">
                    You're all set with {trainerName} on {date} at {time}. We've sent a confirmation to your email.
                  </p>
                  <button onClick={handleClose} className="btn-primary w-full">
                    Done
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
