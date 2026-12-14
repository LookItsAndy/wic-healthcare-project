import { useEffect, useRef, useState, type SubmitEvent } from "react";
import type {
  CalendarEntry, DosageUnit, EntryType, MoodOptions, RatingScale,
} from "../types/entry";

interface EntryFormModalProps {
  entry: CalendarEntry | null;
  date: string;
  categories: EntryType[];
  onSave: (entry: CalendarEntry) => void;
  onClose: () => void;
}

const moods: MoodOptions[] = ["sad", "neutral", "stressed", "tired", "happy"];
const units: DosageUnit[] = [
  "mg", "mcg", "g", "mL", "tablet", "capsule", "drop", "puff", "IU", "unit",
];

export default function EntryFormModal({
  entry, date, categories, onSave, onClose,
}: EntryFormModalProps) {
  const [type, setType] = useState<EntryType>(entry?.type ?? "journal");
  const original = entry?.type === type ? entry : null;
  const rating = original?.type === "symptom" ? original.severity
    : original?.type === "workout" ? original.intensity : undefined;
  const medication = original?.type === "medication" ? original : null;
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    function field(name: string) {
      return String(data.get(name) ?? "").trim();
    }

    const base = {
      id: entry?.id ?? crypto.randomUUID(),
      date,
      title: field("title"),
      notes: field("notes") || undefined,
    };
    const durationMinutes = Number(field("duration")) || undefined;

    switch (type) {
      case "journal":
        onSave({ ...base, type, mood: (field("mood") || undefined) as MoodOptions | undefined });
        break;
      case "symptom":
        onSave({ ...base, type, severity: Number(field("rating")) as RatingScale, durationMinutes });
        break;
      case "workout":
        onSave({
          ...base, type, exercise: field("exercise"),
          intensity: Number(field("rating")) as RatingScale, durationMinutes,
        });
        break;
      case "medication":
        onSave({
          ...base, type,
          dosage: Number(field("dosage")),
          dosageUnit: field("unit") as DosageUnit,
          timeTaken: field("time") || undefined,
        });
        break;
    }
  }

  return (
    <dialog ref={dialog} className="entry-modal add-modal" onCancel={onClose}
      aria-labelledby="add-heading">
      <h2 id="add-heading">{entry ? "Edit" : "Add"} entry for {date}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Category
          <select value={type} onChange={(event) => setType(event.target.value as EntryType)}>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label>
          {type === "symptom" ? "Symptom name" : type === "medication" ? "Medication name" : "Title"}
          <input name="title" defaultValue={entry?.title} required pattern=".*\S.*" />
        </label>
        {type === "journal" && (
          <label>
            Mood (optional)
            <select name="mood" defaultValue={original?.type === "journal" ? original.mood : undefined}>
              <option value="">No mood selected</option>
              {moods.map((mood) => <option key={mood}>{mood}</option>)}
            </select>
          </label>
        )}
        {type === "workout" && (
          <label>
            Exercise
            <input name="exercise" defaultValue={original?.type === "workout" ? original.exercise : undefined} required pattern=".*\S.*" />
          </label>
        )}
        {(type === "symptom" || type === "workout") && (
          <div key={type}>
            <label>
              {type === "symptom" ? "Severity" : "Intensity"} (1–10)
              <input name="rating" defaultValue={rating} type="number" min="1" max="10" required />
            </label>
            <label>
              Duration in minutes (optional)
              <input name="duration" defaultValue={original && "durationMinutes" in original ? original.durationMinutes : undefined} type="number" min="1" />
            </label>
          </div>
        )}
        {type === "medication" && (
          <>
            <label>
              Dosage
              <input name="dosage" defaultValue={medication?.dosage} type="number" min="0" step="any" required
                onInput={(event) => {
                  const input = event.currentTarget;
                  input.setCustomValidity(input.valueAsNumber === 0 ? "Enter a positive dosage." : "");
                }}
              />
            </label>
            <label>
              Dosage unit
              <select name="unit" defaultValue={medication?.dosageUnit} required>
                <option value="">Choose a unit</option>
                {units.map((unit) => <option key={unit}>{unit}</option>)}
              </select>
            </label>
            <label>
              Time taken (optional)
              <input type="time" name="time" defaultValue={medication?.timeTaken} />
            </label>
          </>
        )}
        <label>
          Notes (optional)
          <textarea name="notes" defaultValue={entry?.notes} rows={3} />
        </label>
        <footer>
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit">{entry ? "Save changes" : "Save entry"}</button>
        </footer>
      </form>
    </dialog>
  );
}
