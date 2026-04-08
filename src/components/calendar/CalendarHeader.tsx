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

import { APP_STRINGS } from "@/constants/calendar";

export default function CalendarHeader({
  currentDate,
  onPrevMonth,
  onNextMonth,
  onPrevYear,
  onNextYear,
  onTodayClick,
}: CalendarHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-5 border-b border-gray-100 bg-white/80 backdrop-blur-md rounded-t-[10px] gap-4">
      <div className="flex items-center gap-2">
        <div className="flex items-center border border-gray-200 rounded-[10px] overflow-hidden bg-gray-50/50">
          <button
            onClick={onPrevYear}
            className="p-2.5 hover:bg-white hover:text-blue-600 transition-all font-bold"
            title={APP_STRINGS.PREV_YEAR}
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <div className="w-[1px] h-4 bg-gray-200" />
          <button
            onClick={onNextYear}
            className="p-2.5 hover:bg-white hover:text-blue-600 transition-all"
            title={APP_STRINGS.NEXT_YEAR}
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
          className="px-5 py-2.5 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 hover:bg-white hover:border-blue-200 hover:text-blue-600 rounded-[10px] transition-all shadow-sm"
        >
          {APP_STRINGS.TODAY}
        </button>

        <div className="flex items-center border border-gray-200 rounded-[10px] overflow-hidden bg-gray-50/50">
          <button
            onClick={onPrevMonth}
            className="p-3 hover:bg-white hover:text-blue-600 transition-all"
            aria-label={APP_STRINGS.PREV_MONTH}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="w-[1px] h-6 bg-gray-200" />
          <button
            onClick={onNextMonth}
            className="p-3 hover:bg-white hover:text-blue-600 transition-all"
            aria-label={APP_STRINGS.NEXT_MONTH}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
