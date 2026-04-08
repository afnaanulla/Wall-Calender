/**
 * Centralized constants for the Calendar application.
 */

export enum StorageKeys {
  NOTES = "calendar_notes",
  STRIKES = "calendar_strikes",
}

export enum DateFormats {
  KEY = "yyyy-MM-dd",
  DISPLAY_MONTH_YEAR = "MMMM yyyy",
}

export const APP_CONFIG = {
  LOCALE: "en-IN",
  DEFAULT_WEEK_STARTS_ON: 1,
};

export const APP_STRINGS = {
  TITLE: "Premium Wall Calendar",
  SUBTITLE: "Interactive premium calendar with range selection",
  NOTES_TITLE: "Notes",
  NOTES_PLACEHOLDER_ENABLED: "What's on your mind for this day?",
  NOTES_PLACEHOLDER_DISABLED: "Click any date to start taking notes...",
  SAVE_BUTTON: "Commit Notes",
  TODAY: "Today",
  PREV_YEAR: "Previous Year",
  NEXT_YEAR: "Next Year",
  PREV_MONTH: "Previous month",
  NEXT_MONTH: "Next month",
  VERSION: "Premium Wall Calendar v1.3",
};

export const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
