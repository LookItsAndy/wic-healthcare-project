import type { CalendarEntry } from "../types/entry";

interface EntryModalProps {
  entry: CalendarEntry;
  onClose: () => void;
}

export default function EntryModal({ entry, onClose }: EntryModalProps) {
  return (
    <div className="modal-overlay">
      <div className="entry-modal">
        <button onClick={onClose}>Close</button>
        <h2>{entry.title}</h2>
        <p>{entry.date}</p>
        <p>{entry.type}</p>
        {entry.notes && <p>Notes: {entry.notes}</p>}
        {entry.type === "symptom" && (
          <div>
            <p>Severity: {entry.severity}/10</p>
            {entry.durationMinutes !== undefined && (
              <p>Duration: {entry.durationMinutes} minutes</p>
            )}
          </div>
        )}

        {entry.type === "journal" && (
          <div>{entry.mood !== undefined && <p>Mood: {entry.mood}</p>}</div>
        )}

        {entry.type === "workout" && (
          <div>
            <p>Exercise: {entry.exercise}</p>
            <p>Intensity: {entry.intensity}/10</p>
            {entry.durationMinutes !== undefined && (
              <p>Duration: {entry.durationMinutes} minutes</p>
            )}
          </div>
        )}

        {entry.type === "medication" && (
          <div>
            {entry.dosage !== undefined && (
              <p>
                Dosage: {entry.dosage} {entry.dosageUnit}
              </p>
            )}
            {entry.timeTaken !== undefined && (
              <p>Time Taken: {entry.timeTaken}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
