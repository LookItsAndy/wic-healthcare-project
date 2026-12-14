// Shared properties:   id,
//                      title,
//                      date,
//                      type,
//                      notes,
// Journal: notes (still optional), mood
// Symptom: Name, Severity, Duration
// Workout: Exercise, duration, intensity
// Medication: Name, Dosage, time taken


export interface BaseEntry {
    id: string;
    title: string;
    date: string;
    notes?: string;
}

// union type
export type DosageUnit = | "mg" | "mcg" | "g" | "mL" | "tablet" | "capsule" | "drop" | "puff" | "IU" | "unit";
export type MoodOptions = | "sad" | "neutral" | "stressed" | "tired" | "happy";
export type RatingScale = | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface JournalEntry extends BaseEntry {
    type: "journal";
    mood?: MoodOptions;
}

export interface SymptomEntry extends BaseEntry {
    type: "symptom";
    //name: string;         title property takes care of this
    severity: RatingScale;
    durationMinutes?: number;
}

export interface WorkoutEntry extends BaseEntry {
    type: "workout";
    exercise: string;
    intensity: RatingScale;
    durationMinutes?: number;
}

export interface MedicationEntry extends BaseEntry {
    type: "medication";
    //medication_name: string;      title property takes care of this
    dosage?: number;
    dosageUnit?: DosageUnit;
    timeTaken?: string;

}


export type CalendarEntry = | JournalEntry | SymptomEntry | WorkoutEntry | MedicationEntry;
export type EntryType = | "journal" | "symptom" | "workout" | "medication";