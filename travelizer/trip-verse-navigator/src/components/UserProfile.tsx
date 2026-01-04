
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';

const UserProfile: React.FC = () => {
  const { user, updateUserPreferences } = useAuth();
  const { toast } = useToast();
  
  const [personalInfo, setPersonalInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  
  const [preferences, setPreferences] = useState({
    budgetPreference: user?.preferences?.budgetPreference || 'mid-range',
    travelStyle: user?.preferences?.travelStyle || 'adventure',
    travelParty: user?.preferences?.travelParty || 'solo',
  });
  
  const handlePersonalInfoChange = (field: string, value: string) => {
    setPersonalInfo(prev => ({ ...prev, [field]: value }));
  };
  
  const handlePreferenceChange = (field: string, value: string) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    // In a real app, this would update the user in the database
    toast({
      title: "Profile Updated",
      description: "Your personal information has been saved.",
    });
  };
  
  const handleSavePreferences = () => {
    updateUserPreferences(preferences);
    toast({
      title: "Preferences Updated",
      description: "Your travel preferences have been saved.",
    });
  };

  // Mock trip history data
  const tripHistory = [
    {
      destination: "Tokyo, Japan",
      date: "October 2023",
      days: 7,
      image: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    },
    {
      destination: "Paris, France",
      date: "July 2023",
      days: 5,
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mb-10">
          <Avatar className="h-24 w-24">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback className="text-2xl">{user?.name?.[0] || 'U'}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold">{user?.name}</h1>
            <p className="text-gray-500">{user?.email}</p>
            <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
              <span className="bg-teal-100 text-teal-700 text-xs px-2.5 py-0.5 rounded-full">
                Travel Enthusiast
              </span>
              <span className="bg-blue-100 text-blue-700 text-xs px-2.5 py-0.5 rounded-full">
                {preferences.travelStyle === 'adventure' ? 'Adventure Seeker' : 
                  preferences.travelStyle === 'relaxation' ? 'Relaxation Lover' : 
                  preferences.travelStyle === 'culture' ? 'Culture Explorer' : 'Food Enthusiast'}
              </span>
              <span className="bg-purple-100 text-purple-700 text-xs px-2.5 py-0.5 rounded-full">
                {preferences.budgetPreference === 'budget' ? 'Budget Traveler' : 
                  preferences.budgetPreference === 'mid-range' ? 'Mid-range Traveler' : 'Luxury Traveler'}
              </span>
            </div>
          </div>
        </div>
        
        <Tabs defaultValue="trips" className="w-full">
          <TabsList className="w-full justify-start mb-6">
            <TabsTrigger value="trips">My Trips</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
          </TabsList>
          
          <TabsContent value="trips">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tripHistory.map((trip, index) => (
                <Card key={index} className="overflow-hidden">
                  <div className="h-40 overflow-hidden">
                    <img 
                      src={trip.image} 
                      alt={trip.destination}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-lg">{trip.destination}</h3>
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>{trip.date}</span>
                      <span>{trip.days} days</span>
                    </div>
                    <div className="mt-4 flex space-x-2">
                      <Button size="sm" variant="outline">View Details</Button>
                      <Button size="sm" variant="ghost">Share</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              <Card className="border-dashed flex items-center justify-center p-8 h-full min-h-[220px]">
                <div className="text-center">
                  <h3 className="font-semibold text-lg mb-2">Plan a New Adventure</h3>
                  <p className="text-gray-500 mb-4">Ready for your next journey?</p>
                  <Button>Create Trip</Button>
                </div>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="preferences">
            <Card>
              <CardHeader>
                <CardTitle>Travel Preferences</CardTitle>
                <CardDescription>
                  Customize your travel experience for better recommendations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="budget-preference">Budget Preference</Label>
                    <Select 
                      value={preferences.budgetPreference} 
                      onValueChange={(value) => handlePreferenceChange('budgetPreference', value)}
                    >
                      <SelectTrigger id="budget-preference">
                        <SelectValue placeholder="Select budget preference" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="budget">Budget-friendly</SelectItem>
                        <SelectItem value="mid-range">Mid-range</SelectItem>
                        <SelectItem value="luxury">Luxury</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="travel-style">Travel Style</Label>
                    <Select 
                      value={preferences.travelStyle} 
                      onValueChange={(value) => handlePreferenceChange('travelStyle', value)}
                    >
                      <SelectTrigger id="travel-style">
                        <SelectValue placeholder="Select travel style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="adventure">Adventure</SelectItem>
                        <SelectItem value="relaxation">Relaxation</SelectItem>
                        <SelectItem value="culture">Culture</SelectItem>
                        <SelectItem value="food">Food</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="travel-party">Travel Party</Label>
                    <Select 
                      value={preferences.travelParty} 
                      onValueChange={(value) => handlePreferenceChange('travelParty', value)}
                    >
                      <SelectTrigger id="travel-party">
                        <SelectValue placeholder="Select travel party" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solo">Solo</SelectItem>
                        <SelectItem value="couple">Couple</SelectItem>
                        <SelectItem value="family">Family</SelectItem>
                        <SelectItem value="friends">Friends</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={handleSavePreferences}>Save Preferences</Button>
              </CardFooter>
            </Card>
          </TabsContent>
          
          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>
                  Update your personal details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="full-name">Full Name</Label>
                    <Input 
                      id="full-name" 
                      value={personalInfo.name} 
                      onChange={(e) => handlePersonalInfoChange('name', e.target.value)} 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      value={personalInfo.email} 
                      onChange={(e) => handlePersonalInfoChange('email', e.target.value)} 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <Input id="new-password" type="password" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <Input id="confirm-password" type="password" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">Delete Account</Button>
                <Button onClick={handleSaveProfile}>Save Changes</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default UserProfile;
