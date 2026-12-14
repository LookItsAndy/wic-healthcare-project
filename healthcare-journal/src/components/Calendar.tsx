import EntryFormModal from "./EntryFormModal";
import DayCell from "./DayCell";
import { mockEntries } from "../data/mockEntries";
import { useState } from "react";
import type { EntryType } from "../types/entry";
import type { CalendarEntry } from "../types/entry";
import EntryModal from "./EntryModal";

export default function Calendar() {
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

  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  function deleteEntry(entry: CalendarEntry) {
    setEntries((previous) => previous.filter((item) => item.id !== entry.id));
    setSelectedEntry(null);
  }

  function saveEntry(entry: CalendarEntry) {
    if (selectedEntry) {
      setEntries((previous) =>
        previous.map((item) => item.id === entry.id ? entry : item),
      );
      setSelectedEntry(null);
    } else {
      setEntries((previous) => [...previous, entry]);
    }
    setSelectedDate(null);
  }

  const today = new Date();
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
    <main>
      <header className="calendar-header">
        <div>
          <div className="journal-label">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="4" y="3" width="16" height="18" rx="3" />
              <path d="M8 3v18M12 8h5M12 12h3" />
            </svg>
            My journal
          </div>
          <h1 aria-live="polite">{monthName} {year}</h1>
        </div>
        <nav aria-label="Calendar navigation">
          <button onClick={() => setCurrentDate(new Date())}>Today</button>
          <button aria-label="Previous month" onClick={prevMonth}>‹</button>
          <button aria-label="Next month" onClick={nextMonth}>›</button>
        </nav>
      </header>
      <div className="category-filters" role="group" aria-label="Filter entries">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => toggleCategory(category)}
            aria-pressed={activeCategories.includes(category)}
            className={`filter-button ${category}`}
          >
            {category}
          </button>
        ))}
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
            weekday={weekDays[(firstDay + day - 1) % 7]}
            isToday={year === today.getFullYear() && month === today.getMonth()
              && day === today.getDate()}
            entries={entries.filter(
              (entry) =>
                entry.date === getDateString(day) &&
                activeCategories.includes(entry.type),
            )}
            onAddEntry={() => setSelectedDate(getDateString(day))}
            onEntryClick={setSelectedEntry}
            key={day}
          />
        ))}
        {emptyDaysEnd.map((day) => (
          <div key={`empty-end-${day}`}></div>
        ))}
      </div>
      {selectedDate !== null && (
        <EntryFormModal
          date={selectedDate}
          entry={selectedEntry}
          categories={categories}
          onSave={saveEntry}
          onClose={() => setSelectedDate(null)}
        />
      )}
      {selectedEntry !== null && selectedDate === null && (
        <EntryModal
          entry={selectedEntry}
          onEdit={() => setSelectedDate(selectedEntry.date)}
          onDelete={() => deleteEntry(selectedEntry)}
          onClose={() => setSelectedEntry(null)}
        />
      )}
    </main>
  );
}
