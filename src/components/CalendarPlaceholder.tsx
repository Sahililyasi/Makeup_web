'use client';

import React from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface CalendarPlaceholderProps {
  selectedDate: string;
  onSelectDate: (dateStr: string) => void;
}

export default function CalendarPlaceholder({
  selectedDate,
  onSelectDate,
}: CalendarPlaceholderProps) {
  const currentMonth = 'June 2026';
  
  // Custom mock days for June 2026 (June 1 is Monday)
  // We'll mark some days as "booked" and others as "available"
  const days = [
    { day: 1, available: true },
    { day: 2, available: true },
    { day: 3, available: false }, // Booked
    { day: 4, available: true },
    { day: 5, available: true },
    { day: 6, available: false }, // Booked (Saturday)
    { day: 7, available: true },
    { day: 8, available: true },
    { day: 9, available: true },
    { day: 10, available: false }, // Booked
    { day: 11, available: true },
    { day: 12, available: true },
    { day: 13, available: false }, // Booked (Saturday)
    { day: 14, available: true },
    { day: 15, available: true },
    { day: 16, available: true },
    { day: 17, available: true },
    { day: 18, available: false }, // Booked
    { day: 19, available: true },
    { day: 20, available: true }, // Available Saturday
    { day: 21, available: true },
    { day: 22, available: true },
    { day: 23, available: false }, // Booked
    { day: 24, available: true },
    { day: 25, available: true },
    { day: 26, available: true },
    { day: 27, available: false }, // Booked Saturday
    { day: 28, available: true },
    { day: 29, available: true },
    { day: 30, available: true },
  ];

  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handleDateClick = (dayNum: number, available: boolean) => {
    if (!available) return;
    const dateStr = `2026-06-${dayNum.toString().padStart(2, '0')}`;
    onSelectDate(dateStr);
  };

  const getDayStatusClass = (dayNum: number, available: boolean) => {
    const dateStr = `2026-06-${dayNum.toString().padStart(2, '0')}`;
    const isSelected = selectedDate === dateStr;

    if (isSelected) {
      return 'bg-rosegold text-charcoal font-semibold border-2 border-charcoal/20 z-10';
    }
    if (!available) {
      return 'bg-charcoal/5 text-charcoal/20 line-through cursor-not-allowed';
    }
    return 'bg-transparent text-charcoal hover:bg-rosegold/20 border border-charcoal/5 hover:border-rosegold';
  };

  return (
    <div className="bg-cream border border-charcoal/10 p-6 flex flex-col space-y-4 shadow-sm w-full max-w-sm mx-auto">
      {/* Calendar Header */}
      <div className="flex justify-between items-center pb-2 border-b border-charcoal/10">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-rosegold" />
          <span className="font-serif text-sm tracking-widest uppercase text-charcoal">
            {currentMonth}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1 hover:text-rosegold transition-colors text-charcoal/40" disabled>
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="p-1 hover:text-rosegold transition-colors text-charcoal/40" disabled>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Weekday Titles */}
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] tracking-wider uppercase text-muted-grey font-medium">
        {weekdays.map((day) => (
          <div key={day} className="py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
        {days.map((item) => {
          const dateStr = `2026-06-${item.day.toString().padStart(2, '0')}`;
          const isSelected = selectedDate === dateStr;
          return (
            <button
              key={item.day}
              type="button"
              onClick={() => handleDateClick(item.day, item.available)}
              className={`h-9 w-9 flex items-center justify-center transition-all duration-300 relative rounded-none ${getDayStatusClass(
                item.day,
                item.available
              )}`}
              disabled={!item.available}
            >
              <span>{item.day}</span>
              {isSelected && (
                <span className="absolute bottom-0.5 right-0.5 bg-charcoal text-cream rounded-full p-0.5">
                  <Check className="w-1.5 h-1.5" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Calendar Legend */}
      <div className="flex justify-between items-center text-[10px] tracking-wider uppercase text-muted-grey pt-4 border-t border-charcoal/5">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-transparent border border-charcoal/20 inline-block"></span>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-charcoal/5 line-through inline-block"></span>
          <span>Booked</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-rosegold inline-block"></span>
          <span>Selected</span>
        </div>
      </div>
      
      <p className="text-[10px] text-center text-muted-grey font-sans mt-2 italic leading-relaxed">
        *Dates are interactive for June 2026. Custom calendar embed (Calendly/Cal.com) can be synced here.
      </p>
    </div>
  );
}
