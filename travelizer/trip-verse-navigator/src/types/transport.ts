
export interface TransportOption {
  id: string;
  company: string;
  price: number;
  [key: string]: any;
}

export interface FlightOption extends TransportOption {
  departure: string;
  arrival: string;
  duration: string;
}

export interface TrainOption extends FlightOption {}

export interface BusOption extends FlightOption {}

export interface CarOption extends TransportOption {
  type: string;
  priceType: string;
}

export interface BookingFormProps {
  fromCity: string;
  toCity: string;
  departDate: Date | undefined;
  returnDate?: Date | undefined;
  transportType: string;
  passengers: number;
}

export type TransportType = 'flight' | 'train' | 'bus' | 'car';
