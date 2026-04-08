"use client";

import { useState, useEffect } from "react";
import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import NotesSection from "./NotesSection";

import { generateMonthGrid } from "@/utils/date";
import { updateDaysWithRange, handleDayClick as handleDayClickUtils } from "@/utils/calendar";
import { CalendarDay, DateRange } from "@/types/calendar";
import { StorageKeys, DateFormats, APP_STRINGS } from "@/constants/calendar";
import { MONTH_IMAGES, FALLBACK_HEADER_IMAGE } from "@/constants/images";
import { format, eachDayOfInterval } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [days, setDays] = useState<CalendarDay[]>([]);
  const [allNotes, setAllNotes] = useState<Record<string, string>>({});
  const [strikedNotes, setStrikedNotes] = useState<Record<string, boolean>>({});

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem(StorageKeys.NOTES);
    const savedStrikes = localStorage.getItem(StorageKeys.STRIKES);
    if (savedNotes) {
      try { 
        setAllNotes(JSON.parse(savedNotes)); 
      } catch (error) {}
    }
    if (savedStrikes) {
      try { 
        setStrikedNotes(JSON.parse(savedStrikes));
      } catch (error) {}
    }
  }, []);

  // Save to LocalStorage when they change
  useEffect(() => {
    if (Object.keys(allNotes).length > 0) {
      localStorage.setItem(StorageKeys.NOTES, JSON.stringify(allNotes));
    }
  }, [allNotes]);

  useEffect(() => {
    if (Object.keys(strikedNotes).length > 0) {
      localStorage.setItem(StorageKeys.STRIKES, JSON.stringify(strikedNotes));
    }
  }, [strikedNotes]);

  useEffect(() => {
    const freshDays = generateMonthGrid(currentDate);
    const daysWithNotes = freshDays.map(day => {
        const dateKey = format(day.date, DateFormats.KEY);
        return {
            ...day,
            notes: allNotes[dateKey] || "",
            isNoteStriked: !!strikedNotes[dateKey]
        };
    });

    const updatedDays = updateDaysWithRange(daysWithNotes, range);
    setDays(updatedDays);
  }, [currentDate, range, allNotes, strikedNotes]);

  const toggleNoteStrike = (date: Date) => {
    const dateKey = format(date, DateFormats.KEY);
    setStrikedNotes(prev => ({
        ...prev,
        [dateKey]: !prev[dateKey]
    }));
  };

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
    const dates = range.end 
        ? eachDayOfInterval({ 
            start: range.start < range.end ? range.start : range.end, 
            end: range.start < range.end ? range.end : range.start 
          })
        : [range.start];

    setAllNotes(prev => {
        const next = { ...prev };
        dates.forEach(day => {
            const key = format(day, DateFormats.KEY);
            if (note === "") {
                delete next[key];
            } else {
                next[key] = note;
            }
        });
        return next;
    });
  };

  const headerImage = MONTH_IMAGES[currentDate.getMonth()] || FALLBACK_HEADER_IMAGE;

  return (
    <div className="max-w-7xl mx-auto p-4 animate-in fade-in duration-700">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
        <div className="relative h-72 overflow-hidden group">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentDate.getFullYear()}-${currentDate.getMonth()}`}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 bg-blue-900" 
            >
              <img 
                src={headerImage} 
                alt={`Header for ${format(currentDate, "MMMM")}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                onError={(error) => {
                  (error.target as HTMLImageElement).src = FALLBACK_HEADER_IMAGE;
                }}
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
          <div className="absolute bottom-8 left-10 text-white drop-shadow-lg z-10">
            <p className="text-sm font-black tracking-[0.3em] uppercase opacity-80 mb-2">{APP_STRINGS.TITLE}</p>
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
            <CalendarGrid 
              days={days} 
              onDayClick={handleDayClick} 
              onNoteClick={toggleNoteStrike}
            />
          </div>
          <div className="lg:w-1/3 p-4 lg:border-l border-gray-100 bg-white/50 backdrop-blur-sm">
            <NotesSection 
                range={range} 
                existingNote={range.start ? allNotes[format(range.start, DateFormats.KEY)] : ""}
                onSave={handleSaveNote}
            />
          </div>
        </div>
        <div className="py-2 bg-gray-50/50 text-center">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{APP_STRINGS.VERSION}</p>
        </div>
      </div>
    </div>
  );
}

