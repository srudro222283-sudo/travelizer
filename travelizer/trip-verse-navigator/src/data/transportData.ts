
export const transportOptions = {
  flight: [
    { id: 'f1', company: 'Sky Airways', departure: '08:30 AM', arrival: '10:45 AM', price: 349, duration: '2h 15m' },
    { id: 'f2', company: 'Ocean Pacific', departure: '12:15 PM', arrival: '02:30 PM', price: 299, duration: '2h 15m' },
    { id: 'f3', company: 'Mountain Express', departure: '04:20 PM', arrival: '06:40 PM', price: 399, duration: '2h 20m' },
  ],
  train: [
    { id: 't1', company: 'Express Rail', departure: '09:00 AM', arrival: '01:30 PM', price: 129, duration: '4h 30m' },
    { id: 't2', company: 'City Link', departure: '02:00 PM', arrival: '06:45 PM', price: 149, duration: '4h 45m' },
  ],
  bus: [
    { id: 'b1', company: 'Comfort Lines', departure: '07:30 AM', arrival: '03:15 PM', price: 79, duration: '7h 45m' },
    { id: 'b2', company: 'Travel Easy', departure: '10:00 PM', arrival: '06:00 AM', price: 69, duration: '8h 00m' },
  ],
  car: [
    { id: 'c1', company: 'Easy Rental', type: 'Economy', price: 45, priceType: 'per day' },
    { id: 'c2', company: 'Easy Rental', type: 'Compact', price: 65, priceType: 'per day' },
    { id: 'c3', company: 'Premium Cars', type: 'SUV', price: 95, priceType: 'per day' },
  ]
};
