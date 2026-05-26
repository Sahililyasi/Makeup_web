'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface BookingDetails {
  name: string;
  email: string;
  phone: string;
  date: string;
  eventType: string;
  guestsCount: number;
  location: string;
  notes: string;
  selectedPackage: string;
  selectedAddons: string[];
}

interface BookingContextType {
  booking: BookingDetails;
  updateBooking: (details: Partial<BookingDetails>) => void;
  resetBooking: () => void;
  submitBooking: () => Promise<boolean>;
  isSubmitting: boolean;
  submitSuccess: boolean;
  setSubmitSuccess: (success: boolean) => void;
}

const initialBooking: BookingDetails = {
  name: '',
  email: '',
  phone: '',
  date: '',
  eventType: 'Bridal',
  guestsCount: 1,
  location: '',
  notes: '',
  selectedPackage: '',
  selectedAddons: [],
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [booking, setBooking] = useState<BookingDetails>(initialBooking);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Load partial state from localStorage on mount (for demo continuity)
  useEffect(() => {
    const saved = localStorage.getItem('aura_booking_draft');
    if (saved) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBooking(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing booking draft', e);
      }
    }
  }, []);

  const updateBooking = (details: Partial<BookingDetails>) => {
    setBooking((prev) => {
      const updated = { ...prev, ...details };
      localStorage.setItem('aura_booking_draft', JSON.stringify(updated));
      return updated;
    });
  };

  const resetBooking = () => {
    setBooking(initialBooking);
    localStorage.removeItem('aura_booking_draft');
    setSubmitSuccess(false);
  };

  const submitBooking = async (): Promise<boolean> => {
    setIsSubmitting(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Save to completed bookings in localStorage
    const existing = localStorage.getItem('aura_submitted_bookings');
    const bookingsList = existing ? JSON.parse(existing) : [];
    bookingsList.push({
      ...booking,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem('aura_submitted_bookings', JSON.stringify(bookingsList));
    localStorage.removeItem('aura_booking_draft');
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    return true;
  };

  return (
    <BookingContext.Provider
      value={{
        booking,
        updateBooking,
        resetBooking,
        submitBooking,
        isSubmitting,
        submitSuccess,
        setSubmitSuccess,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}
