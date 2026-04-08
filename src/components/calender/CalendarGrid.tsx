// src/components/calendar/CalendarGrid.tsx
"use client";

import { CalendarDay } from "@/types/calendar";
import { isBefore, startOfToday } from "date-fns";

type CalendarGridProps = {
  days: CalendarDay[];
  onDayClick: (date: Date) => void;
};

export default function CalendarGrid({ days, onDayClick }: CalendarGridProps) {
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const today = startOfToday();

  return (
    <div className="bg-white rounded-b-3xl p-4">
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 mb-2">
        {weekDays.map((day, i) => (
          <div
            key={i}
            className="text-center text-sm font-medium text-gray-500 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const isCurrentMonth = day.currentMonth;
          const isWeekend = day.isWeekend;
          const isPast = isBefore(day.date, today);

          let cellClasses = `
            min-h-[110px] p-2 border border-gray-100 rounded-2xl transition-all cursor-pointer
            hover:border-gray-300 relative flex flex-col
          `;

          if (!isCurrentMonth) {
            cellClasses += " opacity-40 bg-gray-50";
          } else if (isPast) {
            cellClasses += " bg-gray-50 text-gray-400";
          } else if (isWeekend) {
            cellClasses += " bg-gray-100/50";
          }

          // Range & Selection Styling
          if (day.isStart) {
            cellClasses += " bg-blue-600 text-white rounded-l-2xl z-10 scale-105 shadow-md";
          } else if (day.isEnd) {
            cellClasses += " bg-blue-600 text-white rounded-r-2xl z-10 scale-105 shadow-md";
          } else if (day.isInRange) {
            cellClasses += " bg-blue-100/80";
          }

          // Today Highlight (Black border)
          if (day.isToday) {
            cellClasses += " border-2 border-black shadow-sm ring-1 ring-black/10";
          }

          return (
            <div
              key={index}
              className={cellClasses}
              onClick={() => onDayClick(day.date)}
            >
              {/* Day Number */}
              <div
                className={`text-lg font-semibold ${
                  (day.isStart || day.isEnd) ? "text-white" : (isPast ? "text-gray-400" : "text-gray-800")
                }`}
              >
                {day.date.getDate()}
              </div>

              {/* Today Indicator (Blue Dot) */}
              {day.isToday && (
                <div className={`absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full animate-pulse`} />
              )}

              {/* Notes Display */}
              {day.notes && (
                <div className="mt-1 flex flex-col gap-1 overflow-hidden">
                   <div className={`text-[10px] leading-tight truncate px-1.5 py-0.5 rounded-md 
                     ${(day.isStart || day.isEnd) ? "bg-white/20 text-white" : "bg-blue-50 text-blue-700"}
                     ${isPast ? "line-through opacity-60" : ""}`}>
                     {day.notes}
                   </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}