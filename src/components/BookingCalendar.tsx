'use client';

import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  isToday,
  isBefore,
  addMonths,
  subMonths,
  startOfDay,
} from 'date-fns';
import { useState } from 'react';

interface BookingCalendarProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
}

export function BookingCalendar({ selectedDate, onSelectDate }: BookingCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const today = startOfDay(new Date());

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Don't allow booking Sundays or past dates
  function isDayDisabled(date: Date): boolean {
    return isBefore(date, today) || date.getDay() === 0;
  }

  return (
    <div className="card p-5">
      {/* Month header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
          aria-label="Previous month"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <h3 className="font-semibold text-gray-900">
          {format(currentMonth, 'MMMM yyyy')}
        </h3>
        <button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600"
          aria-label="Next month"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-gray-400 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const disabled = isDayDisabled(day);
          const selected = selectedDate && isSameDay(day, selectedDate);
          const currentMonthDay = isSameMonth(day, currentMonth);
          const todayDay = isToday(day);

          return (
            <button
              key={day.toISOString()}
              onClick={() => !disabled && currentMonthDay && onSelectDate(day)}
              disabled={disabled || !currentMonthDay}
              className={`
                relative h-10 rounded-lg text-sm font-medium transition-all
                ${!currentMonthDay ? 'text-gray-200 cursor-default' : ''}
                ${currentMonthDay && !disabled && !selected ? 'text-gray-700 hover:bg-rose-50 hover:text-rose-600' : ''}
                ${disabled && currentMonthDay ? 'text-gray-300 cursor-not-allowed' : ''}
                ${selected ? 'bg-rose-500 text-white hover:bg-rose-600' : ''}
                ${todayDay && !selected ? 'ring-1 ring-rose-300' : ''}
              `}
            >
              {format(day, 'd')}
              {todayDay && (
                <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${selected ? 'bg-white' : 'bg-rose-400'}`} />
              )}
            </button>
          );
        })}
      </div>

      <p className="text-xs text-gray-400 mt-3 text-center">
        Closed on Sundays
      </p>
    </div>
  );
}
