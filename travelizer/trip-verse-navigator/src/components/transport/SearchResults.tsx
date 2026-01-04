
import React from 'react';
import { format } from 'date-fns';
import { BookingFormProps, TransportType } from '@/types/transport';
import CarOptions from './CarOptions';
import TransportOptions from './TransportOptions';
import { transportOptions } from '@/data/transportData';

interface SearchResultsProps {
  searched: boolean;
  loading: boolean;
  activeTab: TransportType;
  bookingDetails: BookingFormProps;
  handleBooking: (option: any) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({
  searched,
  loading,
  activeTab,
  bookingDetails,
  handleBooking
}) => {
  if (!searched || loading) return null;

  const options = transportOptions[activeTab];

  return (
    <div className="mt-8 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">
          Available {activeTab === 'car' ? 'Rental Options' : 'Transport Options'}
        </h3>
        
        <div className="text-sm text-gray-500">
          {bookingDetails.fromCity} to {bookingDetails.toCity} • {' '}
          {bookingDetails.departDate && format(bookingDetails.departDate, "MMMM d, yyyy")}
        </div>
      </div>
      
      {activeTab === 'car' ? (
        <CarOptions 
          options={options as any} 
          departDate={bookingDetails.departDate}
          returnDate={bookingDetails.returnDate}
          handleBooking={handleBooking}
        />
      ) : (
        <TransportOptions 
          options={options as any}
          activeTab={activeTab}
          fromCity={bookingDetails.fromCity}
          toCity={bookingDetails.toCity}
          handleBooking={handleBooking}
        />
      )}
    </div>
  );
};

export default SearchResults;
