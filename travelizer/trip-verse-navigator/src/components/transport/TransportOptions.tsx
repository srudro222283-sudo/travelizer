
import React from 'react';
import { Plane, Train, Bus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FlightOption, TrainOption, BusOption, TransportType } from '@/types/transport';

interface TransportOptionsProps {
  options: (FlightOption | TrainOption | BusOption)[];
  activeTab: TransportType;
  fromCity: string;
  toCity: string;
  handleBooking: (option: FlightOption | TrainOption | BusOption) => void;
}

const TransportOptions: React.FC<TransportOptionsProps> = ({
  options,
  activeTab,
  fromCity,
  toCity,
  handleBooking
}) => {
  return (
    <div className="space-y-4 mt-8">
      {options.map((option) => (
        <Card key={option.id} className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-5">
            <div className="bg-slate-50 p-4 md:col-span-2">
              <div className="flex items-center space-x-4">
                <div className="bg-white p-2 rounded-full">
                  {activeTab === 'flight' && <Plane className="w-6 h-6 text-teal-500" />}
                  {activeTab === 'train' && <Train className="w-6 h-6 text-teal-500" />}
                  {activeTab === 'bus' && <Bus className="w-6 h-6 text-teal-500" />}
                </div>
                <div>
                  <h3 className="font-medium">{option.company}</h3>
                  <p className="text-sm text-gray-500">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} #{option.id}</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 md:col-span-2">
              <div className="flex justify-between items-center h-full">
                <div className="text-center">
                  <p className="font-medium text-lg">{option.departure}</p>
                  <p className="text-sm text-gray-500">{fromCity}</p>
                </div>
                
                <div className="text-center py-2 px-4 rounded-full bg-gray-100">
                  <span className="text-xs text-gray-500">{option.duration}</span>
                </div>
                
                <div className="text-center">
                  <p className="font-medium text-lg">{option.arrival}</p>
                  <p className="text-sm text-gray-500">{toCity}</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 flex flex-col justify-center border-t md:border-t-0 md:border-l">
              <p className="font-medium text-xl text-center mb-2">${option.price}</p>
              <Button 
                onClick={() => handleBooking(option)}
                className="w-full"
              >
                Book
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default TransportOptions;
