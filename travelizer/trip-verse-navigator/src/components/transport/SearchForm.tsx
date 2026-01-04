
import React from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { BookingFormProps, TransportType } from '@/types/transport';

interface SearchFormProps {
  bookingDetails: BookingFormProps;
  activeTab: TransportType;
  handleInputChange: (field: keyof BookingFormProps, value: any) => void;
  handleSearch: () => void;
  loading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({
  bookingDetails,
  activeTab,
  handleInputChange,
  handleSearch,
  loading
}) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="from-city">From</Label>
          <Input 
            id="from-city" 
            placeholder="City or airport" 
            value={bookingDetails.fromCity}
            onChange={(e) => handleInputChange('fromCity', e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="to-city">To</Label>
          <Input 
            id="to-city" 
            placeholder="City or airport" 
            value={bookingDetails.toCity}
            onChange={(e) => handleInputChange('toCity', e.target.value)}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="depart-date">Depart Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !bookingDetails.departDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {bookingDetails.departDate ? format(bookingDetails.departDate, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 pointer-events-auto">
              <Calendar
                mode="single"
                selected={bookingDetails.departDate}
                onSelect={(date) => handleInputChange('departDate', date)}
                initialFocus
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        </div>
        
        {(activeTab === 'flight' || activeTab === 'car') && (
          <div className="space-y-2">
            <Label htmlFor="return-date">Return Date {activeTab !== 'car' && '(Optional)'}</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !bookingDetails.returnDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {bookingDetails.returnDate ? format(bookingDetails.returnDate, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 pointer-events-auto">
                <Calendar
                  mode="single"
                  selected={bookingDetails.returnDate}
                  onSelect={(date) => handleInputChange('returnDate', date)}
                  disabled={(date) => 
                    bookingDetails.departDate ? date < bookingDetails.departDate : false
                  }
                  initialFocus
                  className="pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activeTab !== 'car' && (
          <div className="space-y-2">
            <Label htmlFor="passengers">Passengers</Label>
            <Select 
              value={bookingDetails.passengers.toString()}
              onValueChange={(value) => handleInputChange('passengers', parseInt(value))}
            >
              <SelectTrigger id="passengers">
                <SelectValue placeholder="Select number of passengers" />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
        
        {activeTab === 'flight' && (
          <div className="space-y-2">
            <Label htmlFor="class">Class</Label>
            <Select 
              value={bookingDetails.transportType}
              onValueChange={(value) => handleInputChange('transportType', value)}
            >
              <SelectTrigger id="class">
                <SelectValue placeholder="Select class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="economy">Economy</SelectItem>
                <SelectItem value="premium">Premium Economy</SelectItem>
                <SelectItem value="business">Business</SelectItem>
                <SelectItem value="first">First Class</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
      
      <Button 
        className="w-full" 
        size="lg"
        onClick={handleSearch}
        disabled={loading}
      >
        {loading ? "Searching..." : "Search"}
      </Button>
    </div>
  );
};

export default SearchForm;
