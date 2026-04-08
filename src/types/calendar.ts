export type CalendarDay = {
    date: Date;
    currentMonth: boolean;
    dayOfWeek: number;
    isWeekend: boolean;
    isToday: boolean;
    isSelected: boolean;
    isInRange: boolean;
    isStart: boolean;
    isEnd: boolean;
    notes?: string;
    isNoteStriked?: boolean;
};

export type DateRange = {
    start: Date | null;
    end: Date | null;
}
