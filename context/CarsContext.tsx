import React, { createContext, useContext, useState } from "react";
import { v4 as uuidv4 } from "uuid";

export type Car = {
  id: string;
  make: string;
  model: string;
  costPerDay: number;
  image: string;
};

export type Booking = {
  id: string;
  carId: string;
  days: number;
  total: number;
  createdAt: number;
};

type ContextType = {
  cars: Car[];
  addCar: (c: Omit<Car, "id">) => void;
  bookings: Booking[];
  addBooking: (b: Omit<Booking, "id" | "createdAt">) => Booking;
  getCarById: (id: string) => Car | undefined;
};

const CarsContext = createContext<ContextType | undefined>(undefined);

const sampleCars: Car[] = [
  {
    id: "1",
    make: "Toyota",
    model: "Corolla",
    costPerDay: 30,
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: "2",
    make: "Ford",
    model: "Mustang",
    costPerDay: 85,
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=60",
  },
];

export const CarsProvider: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const [cars, setCars] = useState<Car[]>(sampleCars);
  const [bookings, setBookings] = useState<Booking[]>([]);

  function addCar(newCar: Omit<Car, "id">) {
    setCars((s) => [...s, { ...newCar, id: uuidv4() }]);
  }

  function addBooking(booking: Omit<Booking, "id" | "createdAt">) {
    const b: Booking = { ...booking, id: uuidv4(), createdAt: Date.now() };
    setBookings((s) => [b, ...s]);
    return b;
  }

  function getCarById(id: string) {
    return cars.find((c) => c.id === id);
  }

  return (
    <CarsContext.Provider value={{ cars, addCar, bookings, addBooking, getCarById }}>
      {children}
    </CarsContext.Provider>
  );
};

export function useCars() {
  const ctx = useContext(CarsContext);
  if (!ctx) throw new Error("useCars must be used inside CarsProvider");
  return ctx;
}
