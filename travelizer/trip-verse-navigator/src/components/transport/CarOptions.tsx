
import React from 'react';
import { format } from 'date-fns';
import { Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card';
import { CarOption } from '@/types/transport';

interface CarOptionsProps {
  options: CarOption[];
  departDate?: Date;
  returnDate?: Date;
  handleBooking: (option: CarOption) => void;
}

const CarOptions: React.FC<CarOptionsProps> = ({
  options,
  departDate,
  returnDate,
  handleBooking
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {options.map((option) => (
        <Card key={option.id} className="overflow-hidden">
          <CardHeader className="bg-slate-50 p-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg">{option.type}</CardTitle>
              <div className="bg-white p-2 rounded-full">
                <Car className="w-6 h-6 text-teal-500" />
              </div>
            </div>
            <CardDescription>{option.company}</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Rental period:</span>
                <span className="font-medium">
                  {departDate && format(departDate, "MMM dd")} - 
                  {returnDate ? format(returnDate, " MMM dd") : " --"}
                </span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Price:</span>
                <span className="text-lg">${option.price} <span className="text-sm text-gray-500">{option.priceType}</span></span>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-white border-t p-4">
            <Button 
              onClick={() => handleBooking(option)}
              className="w-full"
            >
              Book Now
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

export default CarOptions;
