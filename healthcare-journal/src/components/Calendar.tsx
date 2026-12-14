import DayCell from "./DayCell";
import { mockEntries } from "../data/mockEntries";
import { useState } from "react";
import type { EntryType } from "../types/entry";
import type { CalendarEntry } from "../types/entry";
import EntryModal from "./EntryModal";

export default function Calender() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeCategories, setActiveCategories] = useState<EntryType[]>([
    "journal",
    "symptom",
    "workout",
    "medication",
  ]);

  const categories: EntryType[] = [
    "journal",
    "symptom",
    "workout",
    "medication",
  ];

  const [selectedEntry, setSelectedEntry] = useState<CalendarEntry | null>(
    null,
  );

  const [entries, setEntries] = useState<CalendarEntry[]>(mockEntries);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // requesting the last day of next month returns the last day of current month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);

  // need to determine the correct day of week that each date lands on
  const firstDay = new Date(year, month, 1).getDay();
  const emptyDays = Array.from({ length: firstDay }, (_, index) => index);
  // empty cells at beginning will require new cells to fill for the last row, representing the next month
  const totalCells = firstDay + daysInMonth; // gives the total number of cells after lining days up with correct day of week. will need to calculate the number of cells missing for the last week
  const emptyDaysEnd = Array.from(
    { length: (7 - (totalCells % 7)) % 7 },
    (_, index) => index,
  );

  const monthName = currentDate.toLocaleString("en-US", {
    month: "long",
  });

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // helper function to convert days array elements into actual string dates
  function getDateString(day: number): string {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function nextMonth() {
    setCurrentDate(new Date(year, month + 1, 1));
  }

  function prevMonth() {
    setCurrentDate(new Date(year, month - 1, 1));
  }

  function toggleCategory(category: EntryType) {
    if (activeCategories.includes(category)) {
      setActiveCategories(activeCategories.filter((item) => item !== category));
    } else {
      setActiveCategories([...activeCategories, category]);
    }
  }

  return (
    <div>
      <div className="category-filters">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => toggleCategory(category)}
            className={`filter-button ${category} ${
              activeCategories.includes(category) ? "active" : "inactive"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="calendar-header">
        <button onClick={prevMonth}>&lt;</button>
        <h1>
          {monthName} {year}
        </h1>
        <button onClick={nextMonth}>&gt;</button>
      </div>
      <div className="calendar-grid">
        {weekDays.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="days-grid">
        {emptyDays.map((day) => (
          <div key={`empty-start-${day}`}></div>
        ))}
        {days.map((day) => (
          <DayCell
            day={day}
            entries={entries.filter(
              (entry) =>
                entry.date === getDateString(day) &&
                activeCategories.includes(entry.type),
            )}
            onEntryClick={setSelectedEntry}
            key={day}
          />
        ))}
        {emptyDaysEnd.map((day) => (
          <div key={`empty-end-${day}`}></div>
        ))}
      </div>
      {selectedEntry !== null && (
        <EntryModal
          entry={selectedEntry}
          onClose={() => setSelectedEntry(null)}
        />
      )}
    </div>
  );
}
