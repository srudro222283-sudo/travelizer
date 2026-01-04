
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Star, Users, Compass, CreditCard, Utensils, Car, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const featuresList = [
  {
    icon: <Compass className="w-8 h-8 text-teal-500" />,
    title: 'Smart Route Planning',
    description: 'AI-powered route optimization based on your transport preferences, budget, and time constraints.',
    link: '/trip-planner'
  },
  {
    icon: <Calendar className="w-8 h-8 text-teal-500" />,
    title: 'Intelligent Itineraries',
    description: 'Create detailed day-by-day plans with activities, transport, and rest periods tailored to your style.',
    link: '/trip-planner'
  },
  {
    icon: <Car className="w-8 h-8 text-teal-500" />,
    title: 'Transport Booking',
    description: 'Find and book the best transportation options for your journey, from flights to car rentals.',
    link: '/transport-booking'
  },
  {
    icon: <Utensils className="w-8 h-8 text-teal-500" />,
    title: 'Food Finder',
    description: 'Discover local cuisine and restaurants based on your taste preferences and budget.',
    link: '/food-finder'
  },
  {
    icon: <Heart className="w-8 h-8 text-teal-500" />,
    title: 'Fan Story Wall',
    description: 'Share your travel experiences and read inspiring stories from fellow travelers.',
    link: '/fan-stories'
  },
  {
    icon: <CreditCard className="w-8 h-8 text-teal-500" />,
    title: 'Budget Optimization',
    description: 'Fine-tune your travel budget with real-time cost estimates and expense tracking.',
    link: '/trip-planner'
  }
];

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Plan Trips Like Never Before
          </h2>
          <p className="text-lg text-gray-700">
            Travelizer combines powerful AI with comprehensive travel tools to create
            seamless, personalized experiences for every journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm card-hover"
            >
              <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-lg bg-teal-50">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 mb-4">{feature.description}</p>
              <Link to={feature.link}>
                <Button variant="outline" size="sm">
                  Try it now
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
