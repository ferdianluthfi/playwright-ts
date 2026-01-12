// Data exports
import flightSearchData from './flight-search-data.json';
import userData from './user-data.json';

export { flightSearchData, userData };

// Type definitions for test data
export interface FlightSearch {
  id: string;
  origin: string;
  destination: string;
  date: string;
  description: string;
  expectedError?: string;
}

export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface Passenger {
  id: string;
  title: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  nationality: string;
  passportNumber: string;
  passportExpiry: string;
}

// Helper functions to get test data
export const getValidSearches = (): FlightSearch[] => flightSearchData.validSearches;
export const getInvalidSearches = (): FlightSearch[] => flightSearchData.invalidSearches;
export const getOrigins = (): string[] => flightSearchData.locations.origins;
export const getDestinations = (): string[] => flightSearchData.locations.destinations;
export const getUsers = (): User[] => userData.users;
export const getPassengers = (): Passenger[] => userData.passengers;

// Get random test data
export const getRandomOrigin = (): string => {
  const origins = getOrigins();
  return origins[Math.floor(Math.random() * origins.length)];
};

export const getRandomDestination = (): string => {
  const destinations = getDestinations();
  return destinations[Math.floor(Math.random() * destinations.length)];
};

export const getRandomFutureDate = (daysAhead: number = 30): string => {
  const date = new Date();
  date.setDate(date.getDate() + Math.floor(Math.random() * daysAhead) + 1);
  return date.toISOString().split('T')[0];
};
