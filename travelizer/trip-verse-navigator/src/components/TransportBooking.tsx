
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { BookingFormProps, TransportType } from '@/types/transport';
import SearchForm from './transport/SearchForm';
import SearchResults from './transport/SearchResults';

const TransportBooking = () => {
  const [activeTab, setActiveTab] = useState<TransportType>('flight');
  const { toast } = useToast();
  
  const [bookingDetails, setBookingDetails] = useState<BookingFormProps>({
    fromCity: '',
    toCity: '',
    departDate: undefined,
    returnDate: undefined,
    transportType: 'economy',
    passengers: 1
  });
  
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const handleInputChange = (field: keyof BookingFormProps, value: any) => {
    setBookingDetails(prev => ({ ...prev, [field]: value }));
  };
  
  const handleSearch = () => {
    if (!bookingDetails.fromCity || !bookingDetails.toCity || !bookingDetails.departDate) {
      toast({
        title: "Missing Information",
        description: "Please fill all required fields",
        variant: "destructive"
      });
      return;
    }
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSearched(true);
    }, 1500);
  };
  
  const handleBooking = (option: any) => {
    toast({
      title: "Booking Confirmed",
      description: `Your ${activeTab} booking has been confirmed!`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Transport Booking</h2>
        
        <Tabs defaultValue="flight" value={activeTab} onValueChange={(value) => setActiveTab(value as TransportType)}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="flight">Flights</TabsTrigger>
            <TabsTrigger value="train">Trains</TabsTrigger>
            <TabsTrigger value="bus">Buses</TabsTrigger>
            <TabsTrigger value="car">Car Rental</TabsTrigger>
          </TabsList>
          
          <Card>
            <CardHeader>
              <CardTitle>Find your perfect {activeTab} option</CardTitle>
              <CardDescription>
                Search for the best {activeTab} options for your journey
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SearchForm 
                bookingDetails={bookingDetails}
                activeTab={activeTab}
                handleInputChange={handleInputChange}
                handleSearch={handleSearch}
                loading={loading}
              />
            </CardContent>
            <CardFooter>
              {/* Empty footer to maintain consistent spacing */}
            </CardFooter>
          </Card>
        </Tabs>
        
        <SearchResults 
          searched={searched}
          loading={loading}
          activeTab={activeTab}
          bookingDetails={bookingDetails}
          handleBooking={handleBooking}
        />
      </div>
    </div>
  );
};

export default TransportBooking;
