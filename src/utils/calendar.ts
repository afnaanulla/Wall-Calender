import { CalendarDay, DateRange } from "@/types/calendar";
import { isWithinInterval, isSameDay } from "date-fns";
import { formatDisplayDate } from "./date";

export function updateDaysWithRange(
    days: CalendarDay[],
    range: DateRange
): CalendarDay[] {
    return days.map((day) => {
        const isStart = range.start ? isSameDay(day.date, range.start) : false;
        const isEnd = range.end ? isSameDay(day.date, range.end) : false;
        let isInRange = false;
        if(range.start && range.end) {
            isInRange = isWithinInterval(day.date, {
                start: range.start,
                end: range.end,
            });
        }
        return {
            ...day,
            isStart,
            isEnd,
            isSelected: isStart || isEnd,
            isInRange,
        };
    });
}

export function handleDayClick(
    clickedDate: Date,
    currentRange: DateRange
): DateRange {
    const { start, end } = currentRange;
    
    if ((start && isSameDay(clickedDate, start)) || (end && isSameDay(clickedDate, end))) {
        return { start: null, end: null };
    }

    if(!start) {
        return { start: clickedDate, end: null };
    }
    if(start && clickedDate < start) {
        return { start: clickedDate, end: null };
    }
    return { start, end: clickedDate };
}

export function getRangeText(range: DateRange): string {
    if(!range.start) return "No Date is Selected";
    if(range.start && !range.end) {
        return formatDisplayDate(range.start);
    }
    return `${formatDisplayDate(range.start)} - ${formatDisplayDate(range.end!)}`;
}

