import type { CalendarEntry } from "../types/entry";


export const mockEntries: CalendarEntry[] = [
    {
        id: "1",
        title: "Productive Day",
        date: "2026-12-13",
        type: "journal",
        mood: "happy",
        notes: "Today, I worked on my wic project"

    },
    {
        id: "2",
        title: "Morning run",
        date: "2026-12-12",
        type: "workout",
        exercise: "Running",
        notes: "Went for a morning run to see Abby one last time this year.",
        intensity: 10,
        durationMinutes: 10
    },
    {
        id: "3",
        title: "Headache",
        date: "2026-12-03",
        type: "symptom",
        severity: 4,
        durationMinutes: 45,
        notes: "Started after lunch."
    },
    {
        id: "4",
        title: "Vitamin C",
        date: "2026-12-03",
        type: "medication",
        dosage: 500,
        dosageUnit: "mg",
        timeTaken: "08:30"
    },
    {
        id: "5",
        title: "Long day at school",
        date: "2026-12-05",
        type: "journal",
        mood: "tired"
    },
    {
        id: "6",
        title: "Leg Day",
        date: "2026-12-08",
        type: "workout",
        exercise: "Weightlifting",
        intensity: 8,
        durationMinutes: 90,
        notes: "Focused on squats and leg presses."
    },
    {
        id: "7",
        title: "Sore throat",
        date: "2026-12-09",
        type: "symptom",
        severity: 3,
        notes: "Still ongoing."
    },
    {
        id: "8",
        title: "Vitamin D",
        date: "2026-12-09",
        type: "medication",
        dosage: 1,
        dosageUnit: "tablet"
    },
    {
        id: "9",
        title: "Started a new project",
        date: "2026-12-13",
        type: "journal",
        mood: "happy",
        notes: "Started working on a calendar journal."
    },
    {
        id: "10",
        title: "Evening Walk",
        date: "2026-12-13",
        type: "workout",
        exercise: "Walking",
        intensity: 2,
        durationMinutes: 20
    },
    {
        id: "11",
        title: "New Year's Eve",
        date: "2026-12-31",
        type: "journal",
        mood: "happy"
    },
    {
        id: "12",
        title: "First workout of the year",
        date: "2027-01-01",
        type: "workout",
        exercise: "Running",
        intensity: 5,
        durationMinutes: 25
    },
    {
        id: "13",
        title: "New journal test entry",
        date: "2026-12-15",
        type: "journal",
        mood: "neutral",
        notes: "testing css coloring"
    }
];