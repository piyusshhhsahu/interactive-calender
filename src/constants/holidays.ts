export interface Holiday {
  month: number; // 1-12
  day: number; // 1-31
  name: string;
}

// A predefined list of important Indian national holidays and events.
// This can be expanded with any other important dates!
export const HOLIDAYS: Holiday[] = [
  // January
  { month: 1, day: 1, name: "New Year's Day" },
  { month: 1, day: 12, name: 'National Youth Day' },
  { month: 1, day: 13, name: 'Lohri' },
  { month: 1, day: 14, name: 'Makar Sankranti / Pongal' },
  { month: 1, day: 26, name: 'Republic Day' },
  
  // February
  { month: 2, day: 14, name: "Valentine's Day" },
  { month: 2, day: 19, name: 'Chatrapati Shivaji Maharaj Jayanti' },
  
  // March
  { month: 3, day: 8, name: "International Women's Day" },
  
  // April
  { month: 4, day: 14, name: 'Ambedkar Jayanti' },
  { month: 4, day: 22, name: 'Earth Day' },
  
  // May
  { month: 5, day: 1, name: 'Labour Day / Maharashtra Day' },
  { month: 5, day: 11, name: 'National Technology Day' },
  
  // June
  { month: 6, day: 5, name: 'World Environment Day' },
  { month: 6, day: 21, name: 'International Yoga Day' },
  
  // July
  { month: 7, day: 1, name: "National Doctor's Day" },
  { month: 7, day: 26, name: 'Kargil Vijay Diwas' },
  
  // August
  { month: 8, day: 15, name: 'Independence Day' },
  { month: 8, day: 29, name: 'National Sports Day' },
  
  // September
  { month: 9, day: 5, name: "Teacher's Day" },
  { month: 9, day: 14, name: 'Hindi Diwas' },
  { month: 9, day: 28, name: 'Bhagat Singh Jayanti' },
  
  // October
  { month: 10, day: 2, name: 'Gandhi Jayanti' },
  { month: 10, day: 31, name: 'National Unity Day' },
  
  // November
  { month: 11, day: 14, name: "Children's Day" },
  { month: 11, day: 26, name: 'Constitution Day' },
  
  // December
  { month: 12, day: 4, name: 'Navy Day' },
  { month: 12, day: 22, name: 'National Mathematics Day' },
  { month: 12, day: 25, name: 'Christmas Day' }
  // Note: Floating holidays like Diwali, Eid, Holi change dates every year.
  // We only add fixed-date holidays here for simplicity.
];

/**
 * Checks if a given Date object matches any of our predefined fixed holidays.
 */
export function getHolidayForDate(date: Date): string | null {
  const month = date.getMonth() + 1; // getMonth is 0-indexed
  const day = date.getDate();

  const holiday = HOLIDAYS.find(h => h.month === month && h.day === day);
  return holiday ? holiday.name : null;
}
