
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-white to-teal-50 py-20 md:py-32">
      {/* Decorative elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-100 rounded-full opacity-50 blur-3xl"></div>
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-blue-100 rounded-full opacity-30 blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Travel <span className="text-teal-500">Smarter</span>, 
              <br />Experience <span className="text-teal-500">Better</span>
            </h1>
            <p className="text-lg text-gray-700">
              AI-powered trip planning that optimizes your journey based on your preferences, budget, and time. Let Travelizer craft the perfect adventure for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/trip-planner">
                <Button size="lg" className="group">
                  Plan Your Trip
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/explore">
                <Button size="lg" variant="outline">
                  Explore Destinations
                </Button>
              </Link>
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/20 to-blue-500/20 rounded-xl transform rotate-6"></div>
              <img 
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" 
                alt="Breathtaking mountain landscape" 
                className="rounded-xl shadow-xl object-cover w-full h-[500px] relative z-10"
              />
              
              {/* Floating cards */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg z-20 max-w-[200px]">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white">
                    <span className="font-medium">AI</span>
                  </div>
                  <div>
                    <h3 className="font-medium">Smart Routes</h3>
                    <p className="text-xs text-gray-500">Optimized for you</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-lg shadow-lg z-20 max-w-[200px]">
                <div className="text-center">
                  <p className="text-sm text-gray-700">Budget friendly</p>
                  <p className="text-xl font-bold text-teal-500">Save 35%</p>
                  <p className="text-xs text-gray-500">on average per trip</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
