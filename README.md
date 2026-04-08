# 🗓️ Premium Interactive Wall Calendar

A state-of-the-art, interactive wall calendar designed with a focus on premium aesthetics, seamless navigation, and robust functionality. This application allows users to manage their schedules with range-based note-tracking and high-quality visual month transitions.

## ✨ Key Features

-   **Interactive Grid**: Select single dates or defined ranges with intuitive click logic.
-   **Note Tracking**: Commit notes to specific dates or entire ranges.
-   **Persistent Storage**: Automatic saving of notes and metadata to LocalStorage for a consistent experience across refreshes.
-   **Dynamic Visuals**: High-resolution header images that adapt based on the selected month, powered by Framer Motion for smooth transitions.
-   **Note Persistence**: Past notes are automatically styled with a strike-through, and users can manually toggle strike-through status for active tasks.
-   **Refined Navigation**: Quick navigation across months and years, with a dedicated "Today" focus.

## 🚀 Tech Stack

-   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
-   **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Date Manipulation**: [date-fns](https://date-fns.org/)

## 🏗️ Architecture & Best Practices

The project follows a modular and maintainable architecture:

### 1. Centralized Configuration (Enums)
All "magic values" and configuration settings are centralized in `src/constants/`:
-   `DateFormats`: Standardized formatting keys (e.g., `yyyy-MM-dd`) used for both UI and storage.
-   `StorageKeys`: Centralized keys for LocalStorage management.
-   `APP_STRINGS`: All UI labels, placeholders, and tooltips gathered in one place for easy internationalization (i18n).
-   `MONTH_IMAGES`: Curated list of high-quality Unsplash URLs for monthly context.

### 2. Utility-Driven Logic
Core calendar logic is decoupled from UI components:
-   `utils/date.ts`: Handles month generation, grid calculations, and formatting.
-   `utils/calendar.ts`: Manages range selection logic and day-state updates.

### 3. Responsive Component Design
-   **CalendarHeader**: Mobile-friendly navigation with year and month controls.
-   **CalendarGrid**: A highly interactive date grid with weekend highlighting and today's focused border.
-   **NotesSection**: A side-bar draft system with live "Saved" status indicators.

## 🛠️ Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

## 📈 Version History
- **v1.3**: Centralized all hardcoded values into Enums, synchronized date formatting logic, and optimized image delivery (Current).
- **v1.2**: Added range-based note saving and strike-through persistence.
- **v1.1**: Implemented interactive range selection and LocalStorage support.

---

Built with ❤️ for a premium scheduling experience.
