
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import ItineraryCard from './ItineraryCard';

interface TripDetails {
  destination: string;
  budget: string;
  tripType: string;
  days: number;
  startDate: Date | undefined;
}

interface RouteDetails {
  startPoint: string;
  destination: string;
  transportType: string;
  budgetPreference: string;
}

const TripPlanner: React.FC = () => {
  const [activeTab, setActiveTab] = useState('trip');
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  
  // Trip planner state
  const [tripDetails, setTripDetails] = useState<TripDetails>({
    destination: '',
    budget: 'mid',
    tripType: 'solo',
    days: 3,
    startDate: undefined
  });
  
  // Route planner state
  const [routeDetails, setRouteDetails] = useState<RouteDetails>({
    startPoint: '',
    destination: '',
    transportType: 'car',
    budgetPreference: 'mid'
  });
  
  const handleTripChange = (field: keyof TripDetails, value: any) => {
    setTripDetails(prev => ({ ...prev, [field]: value }));
  };

  const handleRouteChange = (field: keyof RouteDetails, value: string) => {
    setRouteDetails(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setLoading(false);
    setGenerated(true);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">Plan Your Perfect Trip</h2>
        
        <Tabs defaultValue="trip" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="trip">Trip Planner</TabsTrigger>
            <TabsTrigger value="route">Route Optimizer</TabsTrigger>
          </TabsList>
          
          <TabsContent value="trip">
            <Card>
              <CardHeader>
                <CardTitle>Create Your Itinerary</CardTitle>
                <CardDescription>
                  Let our AI build a personalized itinerary based on your preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="destination">Where do you want to go?</Label>
                    <Input 
                      id="destination" 
                      placeholder="e.g., Paris, Tokyo, New York" 
                      value={tripDetails.destination}
                      onChange={(e) => handleTripChange('destination', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="start-date">When are you going?</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !tripDetails.startDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {tripDetails.startDate ? format(tripDetails.startDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 pointer-events-auto">
                        <Calendar
                          mode="single"
                          selected={tripDetails.startDate}
                          onSelect={(date) => handleTripChange('startDate', date)}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget Preference</Label>
                      <Select 
                        value={tripDetails.budget}
                        onValueChange={(value) => handleTripChange('budget', value)}
                      >
                        <SelectTrigger id="budget">
                          <SelectValue placeholder="Select budget" />
                        </SelectTrigger>
                        <SelectContent position="popper">
                          <SelectItem value="budget">Budget-friendly</SelectItem>
                          <SelectItem value="mid">Mid-range</SelectItem>
                          <SelectItem value="luxury">Luxury</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="trip-type">Trip Type</Label>
                      <Select 
                        value={tripDetails.tripType}
                        onValueChange={(value) => handleTripChange('tripType', value)}
                      >
                        <SelectTrigger id="trip-type">
                          <SelectValue placeholder="Select trip type" />
                        </SelectTrigger>
                        <SelectContent position="popper">
                          <SelectItem value="solo">Solo</SelectItem>
                          <SelectItem value="couple">Couple</SelectItem>
                          <SelectItem value="family">Family</SelectItem>
                          <SelectItem value="friends">Friends</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <Label htmlFor="days">Trip Duration: {tripDetails.days} days</Label>
                    </div>
                    <Slider
                      id="days"
                      min={1}
                      max={14}
                      step={1}
                      value={[tripDetails.days]}
                      onValueChange={(value) => handleTripChange('days', value[0])}
                      className="py-4"
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={handleGenerate} 
                  className="w-full" 
                  size="lg"
                  disabled={!tripDetails.destination || loading}
                >
                  {loading ? "Generating Itinerary..." : "Create Itinerary"}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          
          <TabsContent value="route">
            <Card>
              <CardHeader>
                <CardTitle>Optimize Your Route</CardTitle>
                <CardDescription>
                  Find the best way to get from point A to point B
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="start-point">Starting Point</Label>
                    <Input 
                      id="start-point" 
                      placeholder="e.g., Your Hotel, Airport" 
                      value={routeDetails.startPoint}
                      onChange={(e) => handleRouteChange('startPoint', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="route-destination">Destination</Label>
                    <Input 
                      id="route-destination" 
                      placeholder="e.g., Restaurant, Museum, Beach" 
                      value={routeDetails.destination}
                      onChange={(e) => handleRouteChange('destination', e.target.value)}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="transport">Transport Type</Label>
                      <Select 
                        value={routeDetails.transportType}
                        onValueChange={(value) => handleRouteChange('transportType', value)}
                      >
                        <SelectTrigger id="transport">
                          <SelectValue placeholder="Select transport" />
                        </SelectTrigger>
                        <SelectContent position="popper">
                          <SelectItem value="car">Car</SelectItem>
                          <SelectItem value="public">Public Transport</SelectItem>
                          <SelectItem value="uber">Uber/Taxi</SelectItem>
                          <SelectItem value="bike">Bike</SelectItem>
                          <SelectItem value="walking">Walking</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="budget-pref">Budget Preference</Label>
                      <Select 
                        value={routeDetails.budgetPreference}
                        onValueChange={(value) => handleRouteChange('budgetPreference', value)}
                      >
                        <SelectTrigger id="budget-pref">
                          <SelectValue placeholder="Select budget" />
                        </SelectTrigger>
                        <SelectContent position="popper">
                          <SelectItem value="cheap">Economy</SelectItem>
                          <SelectItem value="mid">Standard</SelectItem>
                          <SelectItem value="luxury">Premium</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={handleGenerate} 
                  className="w-full" 
                  size="lg"
                  disabled={!routeDetails.startPoint || !routeDetails.destination || loading}
                >
                  {loading ? "Finding Best Route..." : "Find Best Route"}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Results section */}
        {generated && (
          <div className="mt-12 animate-fade-in">
            <h3 className="text-2xl font-semibold mb-6">
              {activeTab === 'trip' ? 'Your Personalized Itinerary' : 'Optimized Route Options'}
            </h3>
            
            {activeTab === 'trip' ? (
              <div className="space-y-6">
                <ItineraryCard
                  title="Paris Adventure: Culture & Cuisine"
                  days={tripDetails.days}
                  budget={tripDetails.budget}
                  tripType={tripDetails.tripType}
                  destination={tripDetails.destination}
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="overflow-hidden">
                  <div className="bg-teal-50 p-4 border-b">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold">Fastest Route</h4>
                        <p className="text-sm text-gray-600">25 min • 4.2 miles</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">$15.50</p>
                        <p className="text-xs text-gray-500">Uber</p>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-1 w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 text-xs">A</div>
                        <div>
                          <p className="font-medium">{routeDetails.startPoint}</p>
                          <p className="text-sm text-gray-500">Departure</p>
                        </div>
                      </div>
                      <div className="ml-3 h-6 border-l-2 border-dashed border-gray-300"></div>
                      <div className="flex items-start gap-3">
                        <div className="mt-1 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs">B</div>
                        <div>
                          <p className="font-medium">{routeDetails.destination}</p>
                          <p className="text-sm text-gray-500">Arrival</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <div className="p-4 bg-gray-50 border-t">
                    <Button size="sm" className="w-full">Select Route</Button>
                  </div>
                </Card>
                
                <Card className="overflow-hidden">
                  <div className="bg-blue-50 p-4 border-b">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold">Cheapest Route</h4>
                        <p className="text-sm text-gray-600">40 min • 4.5 miles</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">$3.25</p>
                        <p className="text-xs text-gray-500">Public Transport</p>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-1 w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 text-xs">A</div>
                        <div>
                          <p className="font-medium">{routeDetails.startPoint}</p>
                          <p className="text-sm text-gray-500">Departure</p>
                        </div>
                      </div>
                      <div className="ml-3 h-6 border-l-2 border-dashed border-gray-300"></div>
                      <div className="flex items-start gap-3">
                        <div className="mt-1 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xs">B</div>
                        <div>
                          <p className="font-medium">{routeDetails.destination}</p>
                          <p className="text-sm text-gray-500">Arrival</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <div className="p-4 bg-gray-50 border-t">
                    <Button size="sm" variant="outline" className="w-full">Select Route</Button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TripPlanner;
