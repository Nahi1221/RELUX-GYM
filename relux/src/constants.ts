import { Trainer, Program, PricingPlan, Testimonial } from './types';

export const TRAINERS: Trainer[] = [
  {
    id: '1',
    name: 'Marcus Thorne',
    specialization: 'Strength & Conditioning',
    experience: '8+ Years',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800',
    bio: 'Former professional athlete focusing on functional strength and explosive power.'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    specialization: 'Yoga & Mobility',
    experience: '6 Years',
    image: 'https://images.unsplash.com/photo-1518611012118-2969c6360207?auto=format&fit=crop&q=80&w=800',
    bio: 'Specializes in holistic wellness, flexibility, and mind-body connection.'
  },
  {
    id: '3',
    name: 'David Miller',
    specialization: 'Bodybuilding',
    experience: '10+ Years',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    bio: 'Expert in hypertrophy training and nutritional programming for muscle gain.'
  }
];

export const PROGRAMS: Program[] = [
  {
    id: '1',
    title: 'Strength Training',
    description: 'Build raw power and muscle with our comprehensive weightlifting programs.',
    duration: '60 mins',
    price: '$25/session',
    icon: 'Dumbbell'
  },
  {
    id: '2',
    title: 'Cardio Blast',
    description: 'High-intensity interval training designed to torch calories and improve heart health.',
    duration: '45 mins',
    price: '$20/session',
    icon: 'Zap'
  },
  {
    id: '3',
    title: 'Personal Coaching',
    description: 'One-on-one sessions tailored specifically to your unique fitness goals.',
    duration: 'Custom',
    price: '$60/session',
    icon: 'User'
  },
  {
    id: '4',
    title: 'Group Classes',
    description: 'Energetic group workouts that keep you motivated and accountable.',
    duration: '50 mins',
    price: '$15/session',
    icon: 'Users'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '29',
    period: 'month',
    features: [
      'Access to gym floor',
      'Basic locker room access',
      '1 Fitness assessment',
      'Standard equipment'
    ]
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '59',
    period: 'month',
    recommended: true,
    features: [
      'All Basic features',
      'Unlimited group classes',
      'Sauna & Steam room',
      'Guest passes (2/mo)',
      'Free parking'
    ]
  },
  {
    id: 'elite',
    name: 'Elite',
    price: '99',
    period: 'month',
    features: [
      'All Pro features',
      '2 Personal training sessions',
      'Nutrition consultation',
      'Priority booking',
      'Towel service'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    role: 'Member for 2 years',
    content: 'Relux Gym transformed my approach to fitness. The trainers are world-class and the atmosphere is electric.',
    avatar: 'https://i.pravatar.cc/150?u=alex'
  },
  {
    id: '2',
    name: 'Jessica Wu',
    role: 'Pro Member',
    content: 'The facilities are always clean and the equipment is top-notch. Best gym in the city, hands down.',
    avatar: 'https://i.pravatar.cc/150?u=jessica'
  }
];
