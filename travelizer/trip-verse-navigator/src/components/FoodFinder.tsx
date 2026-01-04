
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, Clock, ChevronRight, Search, Map } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Mock data for restaurants
const mockRestaurants = [
  {
    id: 1,
    name: 'Seaside Bistro',
    cuisine: 'Seafood',
    priceRange: '$$',
    rating: 4.8,
    reviews: 324,
    distance: '0.7 mi',
    image: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    openTime: '11:00 AM',
    closeTime: '10:00 PM',
    tags: ['Seafood', 'Outdoor Seating', 'Ocean View'],
    description: 'Elegant seaside dining with fresh local catches and ocean views.',
    address: '123 Coastal Highway, Bay City'
  },
  {
    id: 2,
    name: 'Pasta Paradise',
    cuisine: 'Italian',
    priceRange: '$$',
    rating: 4.5,
    reviews: 256,
    distance: '1.2 mi',
    image: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1734&q=80',
    openTime: '10:00 AM',
    closeTime: '11:00 PM',
    tags: ['Italian', 'Pasta', 'Wine Selection'],
    description: 'Authentic Italian cuisine with homemade pasta and imported ingredients.',
    address: '45 Market Street, Bay City'
  },
  {
    id: 3,
    name: 'Spice Garden',
    cuisine: 'Indian',
    priceRange: '$',
    rating: 4.6,
    reviews: 189,
    distance: '0.5 mi',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    openTime: '11:30 AM',
    closeTime: '9:30 PM',
    tags: ['Indian', 'Spicy', 'Vegetarian Options'],
    description: 'Vibrant Indian dishes with authentic spices and flavors.',
    address: '78 Curry Lane, Bay City'
  },
  {
    id: 4,
    name: 'Green Earth Cafe',
    cuisine: 'Vegetarian',
    priceRange: '$$',
    rating: 4.7,
    reviews: 210,
    distance: '0.3 mi',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    openTime: '8:00 AM',
    closeTime: '8:00 PM',
    tags: ['Vegetarian', 'Organic', 'Healthy'],
    description: 'Fresh, organic vegetarian dishes in a cozy atmosphere.',
    address: '22 Green Street, Bay City'
  },
  {
    id: 5,
    name: 'Sushi Master',
    cuisine: 'Japanese',
    priceRange: '$$$',
    rating: 4.9,
    reviews: 347,
    distance: '1.5 mi',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    openTime: '12:00 PM',
    closeTime: '10:30 PM',
    tags: ['Japanese', 'Sushi', 'Fresh Fish'],
    description: 'Premium sushi experience with the freshest ingredients and expert chefs.',
    address: '115 Ocean Drive, Bay City'
  },
  {
    id: 6,
    name: 'Burger Joint',
    cuisine: 'American',
    priceRange: '$',
    rating: 4.4,
    reviews: 289,
    distance: '0.6 mi',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1698&q=80',
    openTime: '11:00 AM',
    closeTime: '11:00 PM',
    tags: ['Burgers', 'Fast Food', 'Family Friendly'],
    description: 'Classic American burgers and shakes in a retro setting.',
    address: '33 Main Street, Bay City'
  }
];

const cuisines = ['All', 'Seafood', 'Italian', 'Indian', 'Japanese', 'American', 'Vegetarian'];

const FoodFinder: React.FC = () => {
  const { toast } = useToast();
  const [location, setLocation] = useState('');
  const [cuisine, setCuisine] = useState('All');
  const [priceRange, setPriceRange] = useState([2]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);
  const [view, setView] = useState('list');
  
  const handleSearch = () => {
    if (!location) {
      toast({
        title: "Location Required",
        description: "Please enter a location to find restaurants",
        variant: "destructive",
      });
      return;
    }

    setSearching(true);
    setSelectedRestaurant(null);
    
    // Simulate API call delay
    setTimeout(() => {
      let results = [...mockRestaurants];
      
      // Filter by cuisine if not 'All'
      if (cuisine !== 'All') {
        results = results.filter(r => r.cuisine === cuisine);
      }
      
      // Filter by price range
      const priceMapping = ['$', '$$', '$$$'];
      const selectedPrice = priceMapping[priceRange[0] - 1];
      if (selectedPrice) {
        results = results.filter(r => r.priceRange === selectedPrice);
      }
      
      setSearchResults(results);
      setSearching(false);
    }, 1500);
  };
  
  const handleViewRestaurant = (restaurant: any) => {
    setSelectedRestaurant(restaurant);
  };
  
  const handleBookTable = () => {
    toast({
      title: "Reservation Confirmed",
      description: `Your table at ${selectedRestaurant?.name} has been booked!`,
    });
  };
  
  const getPriceLabel = (value: number) => {
    switch(value) {
      case 1: return 'Budget ($)';
      case 2: return 'Moderate ($$)';
      case 3: return 'Premium ($$$)';
      default: return 'Moderate ($$)';
    }
  };
  
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Food Finder</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Discover the best local cuisine and restaurants tailored to your taste and budget preferences.
        </p>
        
        <Card className="mb-10">
          <CardHeader>
            <CardTitle>Find Local Restaurants</CardTitle>
            <CardDescription>Search for restaurants by location, cuisine type, and budget</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <Input 
                    id="location" 
                    placeholder="Enter city, neighborhood or address" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                  <div className="absolute top-0 right-0 h-full flex items-center pr-3">
                    <MapPin className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="cuisine">Cuisine Type</Label>
                <Select value={cuisine} onValueChange={setCuisine}>
                  <SelectTrigger id="cuisine">
                    <SelectValue placeholder="Select cuisine type" />
                  </SelectTrigger>
                  <SelectContent>
                    {cuisines.map(c => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <Label>Price Range: {getPriceLabel(priceRange[0])}</Label>
              </div>
              <Slider
                min={1}
                max={3}
                step={1}
                value={priceRange}
                onValueChange={setPriceRange}
                className="py-4"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Budget</span>
                <span>Moderate</span>
                <span>Premium</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              className="w-full" 
              size="lg"
              onClick={handleSearch}
              disabled={searching}
            >
              {searching ? "Searching..." : "Find Restaurants"}
            </Button>
          </CardFooter>
        </Card>
        
        {searchResults.length > 0 && !selectedRestaurant && (
          <div className="animate-fade-in space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold">
                {searchResults.length} restaurants found in {location}
              </h3>
              
              <Tabs value={view} onValueChange={setView} className="w-[400px]">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="list">
                    <Search className="h-4 w-4 mr-2" /> List View
                  </TabsTrigger>
                  <TabsTrigger value="map">
                    <Map className="h-4 w-4 mr-2" /> Map View
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            
            <TabsContent value="list" className="m-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {searchResults.map(restaurant => (
                  <Card key={restaurant.id} className="overflow-hidden hover:shadow-md transition-shadow">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={restaurant.image} 
                        alt={restaurant.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-lg">{restaurant.name}</h3>
                        <Badge variant={restaurant.priceRange === '$' ? 'outline' : 'secondary'}>
                          {restaurant.priceRange}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-500 mb-3">
                        <MapPin className="h-3.5 w-3.5 mr-1" />
                        <span>{restaurant.distance} away</span>
                        <span className="mx-2">•</span>
                        <Clock className="h-3.5 w-3.5 mr-1" />
                        <span>{restaurant.openTime} - {restaurant.closeTime}</span>
                      </div>
                      
                      <div className="flex items-center mb-4">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                          <span className="ml-1 font-medium">{restaurant.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500 ml-2">({restaurant.reviews} reviews)</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {restaurant.tags.map((tag: string) => (
                          <Badge key={tag} variant="outline" className="bg-slate-50">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      <Button 
                        variant="ghost" 
                        className="w-full justify-between mt-2"
                        onClick={() => handleViewRestaurant(restaurant)}
                      >
                        <span>View Details</span>
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="map" className="m-0">
              <Card className="w-full h-[500px] flex items-center justify-center bg-slate-50 text-center p-10">
                <div>
                  <p className="text-gray-500 mb-2">Interactive map would appear here, showing all restaurant locations</p>
                  <p className="text-sm text-gray-400">(This would integrate with a mapping service like Google Maps in a production app)</p>
                </div>
              </Card>
            </TabsContent>
          </div>
        )}
        
        {selectedRestaurant && (
          <div className="animate-fade-in">
            <Button 
              variant="ghost" 
              size="sm" 
              className="mb-4"
              onClick={() => setSelectedRestaurant(null)}
            >
              <ChevronRight className="h-4 w-4 mr-1 rotate-180" /> 
              Back to results
            </Button>
            
            <Card className="overflow-hidden">
              <div className="h-64 overflow-hidden">
                <img 
                  src={selectedRestaurant.image} 
                  alt={selectedRestaurant.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl">{selectedRestaurant.name}</CardTitle>
                    <CardDescription>{selectedRestaurant.cuisine} • {selectedRestaurant.priceRange}</CardDescription>
                  </div>
                  <div className="bg-white rounded-full p-2 shadow">
                    <div className="flex items-center">
                      <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                      <span className="ml-1 font-medium">{selectedRestaurant.rating}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <p>{selectedRestaurant.description}</p>
                
                <div className="flex items-center text-sm text-gray-500">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{selectedRestaurant.address}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Open today: {selectedRestaurant.openTime} - {selectedRestaurant.closeTime}</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Popular Dishes</h4>
                    <ul className="text-gray-600 space-y-1">
                      <li>• House Special Pasta</li>
                      <li>• Grilled Sea Bass</li>
                      <li>• Truffle Risotto</li>
                      <li>• Chocolate Lava Cake</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Amenities</h4>
                    <ul className="text-gray-600 space-y-1">
                      <li>• Outdoor seating</li>
                      <li>• WiFi available</li>
                      <li>• Wheelchair accessible</li>
                      <li>• Full bar</li>
                    </ul>
                  </div>
                </div>
                
                <div className="pt-4">
                  <h4 className="font-medium mb-4">Reserve a Table</h4>
                  <div className="flex flex-wrap gap-2">
                    {['6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'].map(time => (
                      <Button 
                        key={time} 
                        variant="outline"
                        className="px-4"
                        onClick={handleBookTable}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
              
              <CardFooter className="border-t pt-6">
                <div className="w-full flex justify-between">
                  <Button variant="outline">View Menu</Button>
                  <Button onClick={handleBookTable}>Book a Table</Button>
                </div>
              </CardFooter>
            </Card>
          </div>
        )}
        
        {searchResults.length === 0 && !searching && location && (
          <Card className="p-10 text-center">
            <div className="mb-6">
              <div className="rounded-full bg-slate-100 w-16 h-16 mx-auto flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <CardTitle className="mb-2">No restaurants found</CardTitle>
              <CardDescription>
                We couldn't find any restaurants in {location} matching your criteria. Try adjusting your filters or searching for a different location.
              </CardDescription>
            </div>
            <Button onClick={() => setLocation('')}>Try Another Location</Button>
          </Card>
        )}
      </div>
    </div>
  );
};

export default FoodFinder;
