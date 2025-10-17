import { useState } from 'react';
import CalendarGrid from '../CalendarGrid';

export default function CalendarGridExample() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Mock logs for the past week
  const mockLogs = [
    { date: new Date(2025, 9, 15), hasScalpLog: true, hasWashLog: true },
    { date: new Date(2025, 9, 16), hasScalpLog: true, hasWashLog: false },
    { date: new Date(2025, 9, 17), hasScalpLog: true, hasWashLog: true },
    { date: new Date(), hasScalpLog: true, hasWashLog: true },
  ];

  return (
    <div className="p-4 max-w-md mx-auto">
      <CalendarGrid
        logs={mockLogs}
        selectedDate={selectedDate}
        onDateSelect={(date) => {
          setSelectedDate(date);
          console.log('Selected date:', date);
        }}
      />
    </div>
  );
}
