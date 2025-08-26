"use client";

import React, { useState, useEffect } from 'react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  addDays, 
  addMonths, 
  subMonths, 
  isSameMonth, 
  isSameDay, 
  isAfter, 
  isBefore,
  parseISO,
  differenceInDays
} from 'date-fns';
import { it } from 'date-fns/locale';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface SpaceData {
  id: string;
  dailyPrice: number;
  currency: string;
  minBookingDays: number;
  maxBookingDays: number;
  discounts: {
    minDays: number;
    maxDays: number;
    percentage: number;
  }[];
  unavailableDates: string[];
  weekendPriceMultiplier?: number;
}

interface BookingCalendarProps {
  spaceData: SpaceData;
  onBookingChange: (dates: Date[], totalPrice: number) => void;
}

export default function BookingCalendar({ spaceData, onBookingChange }: BookingCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectionStart, setSelectionStart] = useState<Date | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const unavailableDates = spaceData.unavailableDates.map(date => parseISO(date));
  const today = new Date();

  const isDateUnavailable = (date: Date) => {
    return unavailableDates.some(unavailable => isSameDay(date, unavailable));
  };

  const isDatePast = (date: Date) => {
    return isBefore(date, today);
  };

  const isDateSelected = (date: Date) => {
    return selectedDates.some(selected => isSameDay(selected, selected));
  };

  const calculatePrice = (dates: Date[]) => {
    if (dates.length === 0) return 0;

    const days = dates.length;
    let basePrice = days * spaceData.dailyPrice;

    // Apply weekend multiplier if configured
    if (spaceData.weekendPriceMultiplier) {
      const weekendDays = dates.filter(date => {
        const day = date.getDay();
        return day === 0 || day === 6; // Sunday or Saturday
      });
      basePrice += weekendDays.length * spaceData.dailyPrice * (spaceData.weekendPriceMultiplier - 1);
    }

    // Apply discounts
    const discount = spaceData.discounts.find(d => 
      days >= d.minDays && days <= d.maxDays
    );

    const discountAmount = discount ? basePrice * (discount.percentage / 100) : 0;
    
    return Math.round(basePrice - discountAmount);
  };

  const getDiscountInfo = (days: number) => {
    return spaceData.discounts.find(d => 
      days >= d.minDays && days <= d.maxDays
    );
  };

  const handleDateClick = (date: Date) => {
    if (isDatePast(date) || isDateUnavailable(date)) return;

    if (!isSelecting) {
      // Start new selection
      setSelectedDates([date]);
      setSelectionStart(date);
      setIsSelecting(true);
    } else {
      // Complete selection
      if (selectionStart && !isSameDay(date, selectionStart)) {
        const start = isBefore(selectionStart, date) ? selectionStart : date;
        const end = isBefore(selectionStart, date) ? date : selectionStart;
        
        // Generate all dates in range
        const datesInRange: Date[] = [];
        let currentDate = start;
        
        while (!isAfter(currentDate, end)) {
          if (!isDatePast(currentDate) && !isDateUnavailable(currentDate)) {
            datesInRange.push(new Date(currentDate));
          }
          currentDate = addDays(currentDate, 1);
        }

        // Check if range contains unavailable dates
        const hasUnavailableDates = datesInRange.length !== differenceInDays(end, start) + 1;
        
        if (!hasUnavailableDates && datesInRange.length >= spaceData.minBookingDays && datesInRange.length <= spaceData.maxBookingDays) {
          setSelectedDates(datesInRange);
        }
      }
      setIsSelecting(false);
      setSelectionStart(null);
    }
  };

  const clearSelection = () => {
    setSelectedDates([]);
    setIsSelecting(false);
    setSelectionStart(null);
  };

  useEffect(() => {
    if (isMounted) {
      const totalPrice = calculatePrice(selectedDates);
      onBookingChange(selectedDates, totalPrice);
    }
  }, [selectedDates, isMounted, onBookingChange]);

  const nextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const renderCalendarDays = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { locale: it });
    const endDate = endOfWeek(monthEnd, { locale: it });

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        const isCurrentMonth = isSameMonth(day, monthStart);
        const isPast = isDatePast(day);
        const isUnavailable = isDateUnavailable(day);
        const isSelected = selectedDates.some(selected => isSameDay(selected, day));
        const isInHoverRange = isSelecting && selectionStart && 
          ((isBefore(selectionStart, day) || isSameDay(selectionStart, day)) && 
           (isBefore(day, new Date()) || isSameDay(day, new Date())));

        let dayClasses = "h-10 w-10 flex items-center justify-center rounded-lg text-sm cursor-pointer transition-all duration-200 ";

        if (!isCurrentMonth) {
          dayClasses += "text-gray-300 ";
        } else if (isPast || isUnavailable) {
          dayClasses += "text-gray-400 bg-gray-100 cursor-not-allowed line-through ";
        } else if (isSelected) {
          dayClasses += "bg-blue-600 text-white font-semibold shadow-md ";
        } else if (isInHoverRange) {
          dayClasses += "bg-blue-100 text-blue-600 ";
        } else {
          dayClasses += "text-gray-700 hover:bg-blue-50 hover:text-blue-600 ";
        }

        days.push(
          <div
            key={format(day, 'yyyy-MM-dd')}
            className={dayClasses}
            onClick={() => handleDateClick(cloneDay)}
          >
            {format(day, 'd')}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day.toString()} className="grid grid-cols-7 gap-1">
          {days}
        </div>
      );
      days = [];
    }

    return <div className="space-y-1">{rows}</div>;
  };

  const totalPrice = calculatePrice(selectedDates);
  const days = selectedDates.length;
  const discount = getDiscountInfo(days);

  if (!isMounted) {
    return <div className="animate-pulse bg-gray-200 h-96 rounded-lg"></div>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Seleziona le date</h3>
        <p className="text-gray-600">
          Scegli i giorni per la tua campagna pubblicitaria
        </p>
      </div>

      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        
        <h3 className="text-lg font-semibold capitalize">
          {format(currentMonth, 'MMMM yyyy', { locale: it })}
        </h3>
        
        <button
          onClick={nextMonth}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Week days */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map(day => (
          <div key={day} className="h-8 flex items-center justify-center text-sm font-medium text-gray-500">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      {renderCalendarDays()}

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-600 rounded"></div>
          <span className="text-gray-600">Selezionato</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-100 rounded line-through"></div>
          <span className="text-gray-600">Non disponibile</span>
        </div>
      </div>

      {/* Selection Summary */}
      {selectedDates.length > 0 && (
        <div className="mt-6 p-4 bg-blue-50 rounded-xl">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-700">Date selezionate:</span>
              <span className="font-semibold">{days} giorni</span>
            </div>
            
            {days > 1 && (
              <>
                <div className="flex justify-between">
                  <span className="text-gray-700">Dal:</span>
                  <span className="font-medium">{format(selectedDates[0], 'dd/MM/yyyy', { locale: it })}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Al:</span>
                  <span className="font-medium">{format(selectedDates[selectedDates.length - 1], 'dd/MM/yyyy', { locale: it })}</span>
                </div>
              </>
            )}
            
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between">
                <span className="text-gray-700">Prezzo giornaliero:</span>
                <span>€{spaceData.dailyPrice}/giorno</span>
              </div>
              
              {discount && (
                <div className="flex justify-between text-green-600">
                  <span>Sconto {discount.percentage}% ({days} giorni):</span>
                  <span>-€{Math.round(days * spaceData.dailyPrice * (discount.percentage / 100))}</span>
                </div>
              )}
              
              <div className="flex justify-between text-lg font-bold text-gray-900 mt-2 pt-2 border-t">
                <span>TOTALE:</span>
                <span>€{totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-3 mt-4">
            <button
              onClick={clearSelection}
              className="flex-1 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancella selezione
            </button>
            <button
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Richiedi per {days} giorni (€{totalPrice.toLocaleString()})
            </button>
          </div>
        </div>
      )}

      {selectedDates.length === 0 && (
        <div className="mt-6 text-center py-4">
          <p className="text-gray-500">Seleziona le date per vedere il prezzo</p>
          <button
            disabled
            className="mt-2 px-6 py-2 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed"
          >
            Richiedi Preventivo
          </button>
        </div>
      )}
    </div>
  );
}