"use client";

import { useState, useEffect } from "react";
import CalendarHeader from "./CalenderHeader";
import CalendarGrid from "./CalendarGrid";
import NotesSection from "./NotesSection";

import { generateMonthGrid } from "@/utils/date";
import { updateDaysWithRange, handleDayClick as handleDayClickUtils } from "@/utils/calendar";
import { CalendarDay, DateRange } from "@/types/calendar";
import { DateFormats, StorageKeys } from "@/constants/calendar";
import { MONTH_IMAGES } from "@/constants/images";
import { format } from "date-fns";


export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [days, setDays] = useState<CalendarDay[]>([]);
  const [allNotes, setAllNotes] = useState<Record<string, string>>({});

  // Load notes from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(StorageKeys.NOTES);
    if (saved) {
      try {
        setAllNotes(JSON.parse(saved));
      } catch (error) {}
    }
  }, []);

  useEffect(() => {
    if (Object.keys(allNotes).length > 0) {
      localStorage.setItem(StorageKeys.NOTES, JSON.stringify(allNotes));
    }
  }, [allNotes]);

  useEffect(() => {
    const freshDays = generateMonthGrid(currentDate);
    const daysWithNotes = freshDays.map(day => ({
        ...day,
        notes: allNotes[format(day.date, DateFormats.KEY)] || ""
    }));

    const updatedDays = updateDaysWithRange(daysWithNotes, range);
    setDays(updatedDays);
  }, [currentDate, range, allNotes]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handlePrevYear = () => {
    setCurrentDate(new Date(currentDate.getFullYear() - 1, currentDate.getMonth(), 1));
  };

  const handleNextYear = () => {
    setCurrentDate(new Date(currentDate.getFullYear() + 1, currentDate.getMonth(), 1));
  };

  const handleTodayClick = () => {
    const today = new Date();
    setCurrentDate(today);
    setRange({ start: null, end: null });
  };

  const handleDayClick = (clickedDate: Date) => {
    const newRange = handleDayClickUtils(clickedDate, range);
    setRange(newRange);
  };

  const handleSaveNote = (note: string) => {
    if (!range.start) return;
    const dateKey = format(range.start, DateFormats.KEY);
    setAllNotes(prev => ({
        ...prev,
        [dateKey]: note
    }));
  };

  const headerImage = MONTH_IMAGES[currentDate.getMonth()];

  return (
    <div className="max-w-7xl mx-auto p-4 animate-in fade-in duration-700">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
        <div className="relative h-72 overflow-hidden group">
          <img 
            src={headerImage} 
            alt="Month Header"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-8 left-10 text-white drop-shadow-lg">
            <p className="text-sm font-black tracking-[0.3em] uppercase opacity-80 mb-2">Interactive Premium Calendar</p>
            <h1 className="text-6xl font-black tracking-tighter">{currentDate.getFullYear()}</h1>
          </div>
        </div>
        <CalendarHeader
          currentDate={currentDate}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onPrevYear={handlePrevYear}
          onNextYear={handleNextYear}
          onTodayClick={handleTodayClick}
        />

        <div className="flex flex-col lg:flex-row bg-gray-50/30">
          <div className="lg:w-2/3 p-4">
            <CalendarGrid days={days} onDayClick={handleDayClick} />
          </div>
          <div className="lg:w-1/3 p-4 lg:border-l border-gray-100 bg-white/50 backdrop-blur-sm">
            <NotesSection 
                range={range} 
                existingNote={range.start ? allNotes[format(range.start, DateFormats.KEY)] : ""}
                onSave={handleSaveNote}
            />
          </div>
        </div>
      </div>
    </div>
  );
}