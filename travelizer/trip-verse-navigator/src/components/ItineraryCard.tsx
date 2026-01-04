
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Share, Download, Star, MapPin, Clock, Utensils, Bed } from 'lucide-react';

interface ItineraryCardProps {
  title: string;
  days: number;
  budget: string;
  tripType: string;
  destination: string;
}

// Mock data for demonstration
const generateMockItinerary = (days: number, destination: string) => {
  const activities = [
    { 
      time: '9:00 AM', 
      title: `Visit ${destination} Museum`, 
      type: 'activity',
      icon: <MapPin className="h-4 w-4" />,
      description: 'Explore the cultural heritage and artistic treasures',
      duration: '2 hours',
    },
    { 
      time: '12:00 PM', 
      title: 'Lunch at Local Restaurant', 
      type: 'food',
      icon: <Utensils className="h-4 w-4" />,
      description: 'Enjoy traditional cuisine in a charming setting',
      duration: '1.5 hours',
    },
    { 
      time: '2:00 PM', 
      title: `${destination} Walking Tour`, 
      type: 'activity',
      icon: <MapPin className="h-4 w-4" />,
      description: 'Discover hidden gems and iconic landmarks with a local guide',
      duration: '3 hours',
    },
    { 
      time: '6:00 PM', 
      title: 'Sunset Viewing Point', 
      type: 'activity',
      icon: <MapPin className="h-4 w-4" />,
      description: 'Witness breathtaking views as the sun sets',
      duration: '1 hour',
    },
    { 
      time: '8:00 PM', 
      title: 'Dinner at Seafood Restaurant', 
      type: 'food',
      icon: <Utensils className="h-4 w-4" />,
      description: 'Savor fresh seafood and local specialties',
      duration: '2 hours',
    },
  ];
  
  const alternateActivities = [
    { 
      time: '10:00 AM', 
      title: `${destination} Botanical Gardens`, 
      type: 'activity',
      icon: <MapPin className="h-4 w-4" />,
      description: 'Wander through beautiful exotic plants and flowers',
      duration: '1.5 hours',
    },
    { 
      time: '12:30 PM', 
      title: 'Street Food Tour', 
      type: 'food',
      icon: <Utensils className="h-4 w-4" />,
      description: 'Sample a variety of local street foods',
      duration: '2 hours',
    },
    { 
      time: '3:00 PM', 
      title: `${destination} River Cruise`, 
      type: 'activity',
      icon: <MapPin className="h-4 w-4" />,
      description: 'See the city from a different perspective',
      duration: '1.5 hours',
    },
    { 
      time: '5:30 PM', 
      title: 'Local Market Shopping', 
      type: 'activity',
      icon: <MapPin className="h-4 w-4" />,
      description: 'Find unique souvenirs and handmade crafts',
      duration: '1 hour',
    },
    { 
      time: '7:30 PM', 
      title: 'Traditional Dance Show & Dinner', 
      type: 'food',
      icon: <Utensils className="h-4 w-4" />,
      description: 'Experience local culture through dance and cuisine',
      duration: '2.5 hours',
    },
  ];

  const itinerary = [];
  
  for (let i = 1; i <= days; i++) {
    itinerary.push({
      day: i,
      activities: i % 2 === 0 ? alternateActivities : activities,
      accommodation: {
        name: i % 2 === 0 ? `${destination} Boutique Hotel` : `${destination} Grand Resort`,
        type: i % 2 === 0 ? 'Boutique Hotel' : 'Resort',
        icon: <Bed className="h-4 w-4" />,
      }
    });
  }
  
  return itinerary;
};

const ItineraryCard: React.FC<ItineraryCardProps> = ({ 
  title, 
  days, 
  budget, 
  tripType,
  destination 
}) => {
  const itinerary = generateMockItinerary(days, destination);
  
  const formatBudget = (budget: string) => {
    switch (budget) {
      case 'budget': return 'Budget-friendly';
      case 'mid': return 'Mid-range';
      case 'luxury': return 'Luxury';
      default: return budget;
    }
  };
  
  const formatTripType = (type: string) => {
    switch (type) {
      case 'solo': return 'Solo Traveler';
      case 'couple': return 'Couple';
      case 'family': return 'Family';
      case 'friends': return 'Friends Group';
      default: return type;
    }
  };

  return (
    <Card className="shadow-md">
      <CardHeader className="bg-gradient-to-r from-teal-500 to-teal-600 text-white">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl md:text-2xl">{title}</CardTitle>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/20">
                {formatBudget(budget)}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/20">
                {formatTripType(tripType)}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/20">
                {days} {days === 1 ? 'Day' : 'Days'}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-white">
              <Share className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-white">
              <Download className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-white">
              <Star className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <Tabs defaultValue={`day-1`} className="w-full">
          <TabsList className="w-full justify-start rounded-none border-b px-4 overflow-x-auto flex-nowrap">
            {itinerary.map((day) => (
              <TabsTrigger key={day.day} value={`day-${day.day}`} className="data-[state=active]:bg-teal-50">
                Day {day.day}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {itinerary.map((day) => (
            <TabsContent key={day.day} value={`day-${day.day}`} className="p-4 pt-6">
              <div className="space-y-6">
                {day.activities.map((activity, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="min-w-[80px] text-right text-sm text-gray-500">
                      {activity.time}
                    </div>
                    
                    <div className="relative">
                      <div className="absolute top-1 left-0 w-3 h-3 bg-teal-500 rounded-full transform -translate-x-1/2"></div>
                      <div className="absolute top-4 bottom-0 left-0 w-px bg-gray-200 transform -translate-x-1/2"></div>
                    </div>
                    
                    <div className="flex-1 pb-6">
                      <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-teal-500">
                            {activity.icon}
                          </span>
                          <h4 className="font-medium">{activity.title}</h4>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                        <div className="flex items-center text-xs text-gray-500">
                          <Clock className="h-3 w-3 mr-1" />
                          {activity.duration}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="flex gap-4">
                  <div className="min-w-[80px] text-right text-sm text-gray-500">
                    Overnight
                  </div>
                  
                  <div className="relative">
                    <div className="absolute top-1 left-0 w-3 h-3 bg-blue-500 rounded-full transform -translate-x-1/2"></div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                      <div className="flex items-center gap-2">
                        <span className="text-blue-500">
                          {day.accommodation.icon}
                        </span>
                        <div>
                          <h4 className="font-medium">{day.accommodation.name}</h4>
                          <p className="text-xs text-gray-500">{day.accommodation.type}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
        
        <div className="p-4 border-t flex justify-between">
          <div className="text-sm text-gray-500">
            Estimated daily budget: <span className="font-semibold text-gray-700">$120-150</span>
          </div>
          <Button size="sm">Save Itinerary</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ItineraryCard;
