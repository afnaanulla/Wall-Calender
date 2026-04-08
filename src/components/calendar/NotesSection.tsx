"use client";

import { useState, useEffect } from "react";
import { DateRange } from "@/types/calendar";
import { formatDisplayDate } from "@/utils/date";
import { APP_STRINGS } from "@/constants/calendar";

type NotesSectionProps = {
  range: DateRange;
  existingNote: string;
  onSave: (note: string) => void;
};

export default function NotesSection({ range, existingNote, onSave }: NotesSectionProps) {
  const [notes, setNotes] = useState<string>("");
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setNotes(existingNote || "");
  }, [existingNote]);

  const handleSave = () => {
    onSave(notes);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const isEnabled = !!range.start;

  const rangeText =
    range.start && range.end
      ? `${formatDisplayDate(range.start)} — ${formatDisplayDate(range.end)}`
      : range.start
      ? formatDisplayDate(range.start)
      : APP_STRINGS.NOTES_PLACEHOLDER_DISABLED;

  const focusDateText = range.start ? formatDisplayDate(range.start) : "";

  return (
    <div className="bg-white rounded-[10px] p-6 shadow-xl border border-gray-100 h-full flex flex-col transform transition-all duration-300 hover:shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-black text-gray-900 tracking-tighter">{APP_STRINGS.NOTES_TITLE}</h2>
        <span className={`px-2 py-1 text-[10px] uppercase font-black rounded-lg transition-colors duration-300 ${
            isSaved ? "bg-green-100 text-green-600" : "bg-blue-50 text-blue-600"
        }`}>
            {isSaved ? "Saved" : "Draft"}
        </span>
      </div>


      {/* Selected Range Display */}
      <div className={`mb-6 p-4 rounded-[10px] transition-all duration-300 shadow-inner 
        ${isEnabled ? "bg-blue-600 text-white scale-100" : "bg-gray-100 text-gray-400 opacity-60"}`}>
        <p className="text-[10px] uppercase tracking-widest font-black mb-1 opacity-70">
            {range.start && range.end ? "SELECTED RANGE" : "SELECTED DATE"}
        </p>
        <p className="font-bold text-lg leading-tight">{rangeText}</p>
        {range.start && range.end && (
            <p className="text-[10px] mt-2 opacity-80 italic font-medium">
                Note will be saved to: {focusDateText}
            </p>
        )}
      </div>

      {/* Textarea */}
      <div className="flex-1 relative mb-6">
        <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            disabled={!isEnabled}
            placeholder={isEnabled ? APP_STRINGS.NOTES_PLACEHOLDER_ENABLED : APP_STRINGS.NOTES_PLACEHOLDER_DISABLED}
            className={`w-full h-full min-h-[300px] p-6 border-2 transition-all duration-500 rounded-[10px] resize-none
                focus:outline-none focus:ring-4 focus:ring-blue-100
                ${isEnabled 
                    ? "bg-white border-blue-50 border-1 shadow-sm focus:border-blue-400" 
                    : "bg-gray-50 border-transparent opacity-40 cursor-not-allowed"}
                text-gray-700 leading-relaxed font-medium placeholder:italic placeholder:font-normal`}
        />
        {isEnabled && (
          <div className="absolute top-4 right-4 w-1 h-16 bg-blue-100/50 rounded-full blur-[1px]" />
        )}
      </div>

      <button
        onClick={handleSave}
        disabled={!isEnabled}
        className={`w-full py-4 rounded-[10px] font-black uppercase text-xs tracking-widest transition-all duration-300 active:scale-95 shadow-lg
          ${isEnabled 
            ? "bg-black text-white hover:bg-gray-800 hover:shadow-gray-300" 
            : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
      >
        {APP_STRINGS.SAVE_BUTTON}
      </button>
      {isEnabled && (
        <p className="mt-4 text-[10px] text-gray-400 text-center uppercase tracking-widest font-bold">
            Saved automatically to this browser
        </p>
      )}
    </div>
  );
}
