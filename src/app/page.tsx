import Calendar from "@/components/calendar/Calendar";
import { APP_STRINGS } from "@/constants/calendar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {APP_STRINGS.TITLE}
          </h1>
          <p className="text-gray-600">
            {APP_STRINGS.SUBTITLE}
          </p>
        </div>


        <Calendar />
      </div>
    </main>
  );
}