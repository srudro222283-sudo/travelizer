
import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import TripPlanner from '@/components/TripPlanner';
import { AuthProvider } from '@/context/AuthContext';

const Index = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Header />
        <main className="pt-20">
          <Hero />
          <Features />
          <TripPlanner />
          
          {/* Testimonials Section */}
          <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                What Our Travelers Say
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center space-x-1 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg 
                          key={star} 
                          xmlns="http://www.w3.org/2000/svg" 
                          className="h-5 w-5 text-yellow-400" 
                          viewBox="0 0 20 20" 
                          fill="currentColor"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    
                    <p className="text-gray-600 mb-6">
                      "Travelizer completely transformed how I plan trips. The AI recommendations were spot on, and I discovered places I never would have found on my own. Saved me hours of research time!"
                    </p>
                    
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-gray-200 mr-3"></div>
                      <div>
                        <h4 className="font-medium">
                          {i === 1 ? 'Sarah Johnson' : i === 2 ? 'Michael Chang' : 'Emma Garcia'}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {i === 1 ? 'Tokyo, Japan' : i === 2 ? 'Barcelona, Spain' : 'New York, USA'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          
          {/* Call to Action */}
          <section className="py-20 gradient-bg text-white">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Start Your Adventure?
              </h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of travelers who plan smarter, save time, and create unforgettable journeys with Travelizer.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href="/signup" className="bg-white text-teal-600 hover:bg-gray-100 transition-colors px-6 py-3 rounded-lg font-medium">
                  Sign Up Free
                </a>
                <a href="/trip-planner" className="bg-transparent border border-white hover:bg-white/10 transition-colors px-6 py-3 rounded-lg font-medium">
                  Plan a Trip
                </a>
              </div>
            </div>
          </section>
        </main>
        
        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Travelizer</h3>
                <p className="text-gray-400">
                  AI-powered trip planning for modern travelers. Create personalized itineraries, optimize routes, and discover unique experiences.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Explore</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Destinations</a></li>
                  <li><a href="#" className="hover:text-white">Trip Planning</a></li>
                  <li><a href="#" className="hover:text-white">Itineraries</a></li>
                  <li><a href="#" className="hover:text-white">Community</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Resources</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">Blog</a></li>
                  <li><a href="#" className="hover:text-white">Travel Guides</a></li>
                  <li><a href="#" className="hover:text-white">FAQs</a></li>
                  <li><a href="#" className="hover:text-white">Support</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Company</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white">About</a></li>
                  <li><a href="#" className="hover:text-white">Careers</a></li>
                  <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
              © {new Date().getFullYear()} Travelizer. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </AuthProvider>
  );
};

export default Index;
