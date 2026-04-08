import {
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    addDays,
    isToday,
    isSameMonth,
    format,
} from "date-fns"

import { CalendarDay } from "@/types/calendar";
import { APP_CONFIG, DateFormats } from "@/constants/calendar";

export function generateMonthGrid(currentDate: Date): CalendarDay[] {
    const startMonth = startOfMonth(currentDate);
    const endMonth = endOfMonth(currentDate);
    const startDate = startOfWeek(startMonth, { weekStartsOn: APP_CONFIG.DEFAULT_WEEK_STARTS_ON as 0 | 1 | 2 | 3 | 4 | 5 | 6 });
    const endDate = endOfWeek(endMonth, { weekStartsOn: APP_CONFIG.DEFAULT_WEEK_STARTS_ON as 0 | 1 | 2 | 3 | 4 | 5 | 6 });
    const days: CalendarDay[] = [];
    let day = startDate;
    while(day <= endDate) {
        const dayOfWeek = day.getDay();
        days.push({
            date: new Date(day),
            currentMonth: isSameMonth(day, currentDate),
            dayOfWeek,
            isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
            isToday: isToday(day),
            isSelected: false,
            isInRange: false,
            isStart: false,
            isEnd: false,
        });
        day = addDays(day, 1);
    }
    return days;
}

export function formatMonthYear(date: Date): string {
    return format(date, DateFormats.DISPLAY_MONTH_YEAR);
}

export function formatDisplayDate(date: Date): string {
    return date.toLocaleDateString(APP_CONFIG.LOCALE);
}