export interface Trainer {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  image: string;
  bio: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  icon: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  recommended?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
