import DateCell from "./DateCell";

export default function CalendarGrid({
  monthImageSrc,
  days,
  selectedStart,
  selectedEnd,
  isInRange,
  isStartDate,
  isEndDate,
  isToday,
  isSunday,
  onDateClick,
}) {
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="calendar-page-surface relative overflow-hidden rounded-3xl">
      {monthImageSrc && (
        <img
          src={monthImageSrc}
          alt="Calendar background"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-slate-950/18 dark:bg-slate-950/40" />
      <div className="calendar-page-lighting absolute inset-0 pointer-events-none" />
      <div className="calendar-page-texture absolute inset-0 pointer-events-none" />

      <div className="relative p-4 sm:p-6">
        <div className="grid grid-cols-7 gap-1 mb-4 text-center text-sm font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
          {weekdays.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map((date, index) => (
            <DateCell
              key={index}
              date={date}
              isSelected={
                isInRange(date) || isStartDate(date) || isEndDate(date)
              }
              isStart={isStartDate(date)}
              isEnd={isEndDate(date)}
              isInRange={isInRange(date)}
              isToday={isToday(date)}
              isSunday={isSunday(date)}
              onClick={() => onDateClick(date)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
