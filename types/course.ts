export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at?: string;
}

export interface ActivityDay {
  date: string; // YYYY-MM-DD
  count: number; // intensity/count (0 to 4)
}

export interface Stats {
  totalCourses: number;
  hoursStudied: number;
  streakDays: number;
}
