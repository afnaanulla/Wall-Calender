// src/components/calendar/CalendarHeader.tsx
"use client";

import { formatMonthYear } from "@/utils/date"; 
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

type CalendarHeaderProps = {
  currentDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onPrevYear: () => void;
  onNextYear: () => void;
  onTodayClick: () => void;
};

export default function CalendarHeader({
  currentDate,
  onPrevMonth,
  onNextMonth,
  onPrevYear,
  onNextYear,
  onTodayClick,
}: CalendarHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-5 border-b border-gray-100 bg-white/80 backdrop-blur-md rounded-t-2xl gap-4">
      <div className="flex items-center gap-2">
         {/* Year Navigation */}
         <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50/50">
          <button
            onClick={onPrevYear}
            className="p-2.5 hover:bg-white hover:text-blue-600 transition-all font-bold"
            title="Previous Year"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <div className="w-[1px] h-4 bg-gray-200" />
          <button
            onClick={onNextYear}
            className="p-2.5 hover:bg-white hover:text-blue-600 transition-all"
            title="Next Year"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>

        <h1 className="text-3xl font-bold text-gray-800 tracking-tight min-w-[200px] text-center">
          {formatMonthYear(currentDate)}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onTodayClick}
          className="px-5 py-2.5 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 hover:bg-white hover:border-blue-200 hover:text-blue-600 rounded-xl transition-all shadow-sm"
        >
          Today
        </button>

        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50/50">
          <button
            onClick={onPrevMonth}
            className="p-3 hover:bg-white hover:text-blue-600 transition-all"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="w-[1px] h-6 bg-gray-200" />
          <button
            onClick={onNextMonth}
            className="p-3 hover:bg-white hover:text-blue-600 transition-all"
            aria-label="Next month"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}