"use client";

import { CalendarDay } from "@/types/calendar";
import { isBefore, startOfToday } from "date-fns";
import { WEEKDAYS } from "@/constants/calendar";

type CalendarGridProps = {
  days: CalendarDay[];
  onDayClick: (date: Date) => void;
  onNoteClick: (date: Date) => void;
};

export default function CalendarGrid({ days, onDayClick, onNoteClick }: CalendarGridProps) {
  const today = startOfToday();

  return (
    <div className="bg-white rounded-b-3xl p-4">
      <div className="grid grid-cols-7 mb-2">
        {WEEKDAYS.map((day, i) => (
          <div
            key={i}
            className={`text-center text-sm font-medium py-2 ${
                (day === "Sat" || day === "Sun") ? "text-rose-500" : "text-gray-500"
            }`}
          >
            {day}
          </div>
        ))}
      </div>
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
            cellClasses += " bg-gray-100 text-gray-500 opacity-60";
          } else if (isWeekend) {
            cellClasses += " bg-rose-50/50 text-rose-700 font-medium";
          }
          if (day.isStart || day.isEnd) {
            cellClasses += isWeekend 
              ? " bg-rose-600 text-rose-50 rounded-2xl z-10 scale-105 shadow-md" 
              : " bg-blue-600 text-white rounded-2xl z-10 scale-105 shadow-md";
            
            if (day.isStart) cellClasses += " rounded-l-2xl";
            if (day.isEnd) cellClasses += " rounded-r-2xl";
          } else if (day.isInRange) {
            cellClasses += isWeekend ? " bg-rose-100/90 text-rose-800" : " bg-blue-100/80";
          }
          if (day.isToday) {
            cellClasses += " border-2 border-black shadow-sm ring-1 ring-black/10";
          }

          return (
            <div
              key={index}
              className={cellClasses}
              onClick={() => onDayClick(day.date)}
            >
              <div
                className={`text-lg font-semibold ${
                  (day.isStart || day.isEnd) 
                    ? (isWeekend ? "text-rose-50" : "text-white") 
                    : (isPast ? "text-gray-400" : (isWeekend ? "text-rose-700" : "text-gray-800"))
                }`}
              >
                {day.date.getDate()}
              </div>
              {day.isToday && (
                <div className={`absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full animate-pulse`} />
              )}
              {day.notes && (
                <div 
                    className="mt-auto pt-1 w-full overflow-hidden"
                    onClick={(event) => {
                        event.stopPropagation();
                        onNoteClick(day.date);
                    }}
                >
                   <div className={`text-[10px] leading-tight truncate px-2 py-1 rounded-lg font-bold border transition-all active:scale-95
                     ${(day.isStart || day.isEnd) 
                        ? "bg-white/20 text-white border-white/30 backdrop-blur-sm" 
                        : (isWeekend 
                            ? "bg-rose-50 text-rose-700 border-rose-100" 
                            : "bg-blue-50 text-blue-700 border-blue-100")}
                     ${(isPast || day.isNoteStriked) ? "line-through opacity-50 grayscale" : ""}`}>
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
