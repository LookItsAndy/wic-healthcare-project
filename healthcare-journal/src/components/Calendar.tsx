export default function Calender() {
  const today = new Date();

  const year = today.getFullYear();
  const month = today.getMonth();

  // requesting the last day of next month returns the last day of current month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);

  // need to determine the correct day of week that each date lands on
  const firstDay = new Date(year, month, 1).getDay();
  const emptyDays = Array.from({ length: firstDay }, (_, index) => index);
  // empty cells at beginning will require new cells to fill for the last row, representing the next month
  const totalCells = firstDay + daysInMonth; // gives the total number of cells after lining days up with correct day of week. will need to calculate the number of cells missing for the last week
  const emptyDaysEnd = Array.from(
    { length: 7 - ((totalCells % 7) % 7) },
    (_, index) => index,
  );

  const monthName = today.toLocaleString("en-US", {
    month: "long",
  });

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div>
      <h1>
        {monthName} {year}
      </h1>
      <div className="calendar-grid">
        {weekDays.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="days-grid">
        {emptyDays.map((day) => (
          <div key={`empty-${day}`}></div>
        ))}
        {days.map((day) => (
          <div key={day}>{day}</div>
        ))}
        {emptyDaysEnd.map((day) => (
          <div key={`empty-${day}`}></div>
        ))}
      </div>
    </div>
  );
}
