import type { CalendarEntry } from "../types/entry";

interface DayCellProps {
  day: number;
  entries: CalendarEntry[];
  onEntryClick: (entry: CalendarEntry) => void;
}

export default function DayCell({ day, entries, onEntryClick }: DayCellProps) {
  return (
    <div className="day-cell">
      {day}
      <div className="day-cell">
        {entries.map((entry) => (
          <button
            key={entry.id}
            className={`entry ${entry.type}`}
            onClick={() => onEntryClick(entry)}
          >
            {entry.title}
          </button>
        ))}
      </div>
    </div>
  );
}
