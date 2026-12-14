import type { CalendarEntry } from "../types/entry";

interface DayCellProps {
  day: number;
  weekday: string;
  isToday: boolean;
  onAddEntry: () => void;
  entries: CalendarEntry[];
  onEntryClick: (entry: CalendarEntry) => void;
}

export default function DayCell({ day, weekday, isToday, entries, onAddEntry, onEntryClick }: DayCellProps) {
  return (
    <div className="day-cell" aria-current={isToday ? "date" : undefined}>
      <div className="day-heading">
        <span className="day-number">{day}</span>
        <span className="weekday">{weekday}</span>
        <button
          type="button"
          className="add-entry-button"
          aria-label={`Add entry for day ${day}`}
          onClick={onAddEntry}
        >
          +
        </button>
      </div>
      <div className="day-entries">
        {entries.map((entry) => (
          <button
            key={entry.id}
            aria-label={`${entry.type}: ${entry.title}`}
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
