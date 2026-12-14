import { useRef } from "react";
import type { CalendarEntry } from "../types/entry";

interface EntryModalProps {
  entry: CalendarEntry;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}

export default function EntryModal({
  entry, onEdit, onDelete, onClose,
}: EntryModalProps) {
  const confirmation = useRef<HTMLDialogElement>(null);

  return (
    <div className="modal-overlay">
      <div className="entry-modal">
        <div className="entry-actions">
          <button onClick={onClose}>Close</button>
          <button onClick={onEdit}>Edit</button>
          <button className="delete" onClick={() => confirmation.current?.showModal()}>
            Delete
          </button>
        </div>
        <h2>{entry.title}</h2>
        <p>{entry.date}</p>
        <p className={`category ${entry.type}`}>{entry.type}</p>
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
      <dialog
        ref={confirmation}
        className="entry-modal delete-confirmation"
        aria-labelledby="delete-title"
        aria-describedby="delete-description"
      >
        <h2 id="delete-title">Delete entry?</h2>
        <p id="delete-description">
          Delete “{entry.title}” from {entry.date}? This can’t be undone.
        </p>
        <footer>
          <button onClick={() => confirmation.current?.close()}>Cancel</button>
          <button className="confirm-delete" onClick={onDelete}>Delete entry</button>
        </footer>
      </dialog>
    </div>
  );
}
