export type Worker = {
  id: string;
  name: string;
  role: string;
  team: string;
  avatar: string;
  status: "present" | "absent" | "leave";
};

export type PunchType = "IN" | "OUT" | "BREAK_IN" | "BREAK_OUT";

export type AttendanceRecord = {
  id: string;
  empId: string;
  name: string;
  punch: PunchType;
  at: string;
  takenBy: string;
};

export const workers: Worker[] = [
  { id: "W001", name: "Aiko Tanaka",   role: "Lead Engineer",   team: "Platform",  avatar: "AT", status: "present" },
  { id: "W002", name: "Marcus Reyes",  role: "Site Supervisor", team: "Field Ops", avatar: "MR", status: "present" },
  { id: "W003", name: "Priya Shah",    role: "Designer",        team: "Product",   avatar: "PS", status: "leave"   },
  { id: "W004", name: "Diego Alvarez", role: "Technician",      team: "Field Ops", avatar: "DA", status: "present" },
  { id: "W005", name: "Lin Wei",       role: "QA Analyst",      team: "Platform",  avatar: "LW", status: "absent"  },
  { id: "W006", name: "Noah Becker",   role: "Foreman",         team: "Field Ops", avatar: "NB", status: "present" },
  { id: "W007", name: "Sara Okafor",   role: "PM",              team: "Product",   avatar: "SO", status: "present" },
  { id: "W008", name: "Yusuf Demir",   role: "Engineer",        team: "Platform",  avatar: "YD", status: "absent"  },
];

export const records: AttendanceRecord[] = [
  { id: "R1", empId: "W001", name: "Aiko Tanaka",   punch: "IN",        at: "2026-05-13T08:02:00Z", takenBy: "manager@acme.com" },
  { id: "R2", empId: "W002", name: "Marcus Reyes",  punch: "IN",        at: "2026-05-13T07:48:00Z", takenBy: "manager@acme.com" },
  { id: "R3", empId: "W004", name: "Diego Alvarez", punch: "IN",        at: "2026-05-13T08:11:00Z", takenBy: "manager@acme.com" },
  { id: "R4", empId: "W001", name: "Aiko Tanaka",   punch: "BREAK_OUT", at: "2026-05-13T12:30:00Z", takenBy: "manager@acme.com" },
  { id: "R5", empId: "W001", name: "Aiko Tanaka",   punch: "BREAK_IN",  at: "2026-05-13T13:05:00Z", takenBy: "manager@acme.com" },
  { id: "R6", empId: "W006", name: "Noah Becker",   punch: "IN",        at: "2026-05-13T07:30:00Z", takenBy: "manager@acme.com" },
  { id: "R7", empId: "W007", name: "Sara Okafor",   punch: "IN",        at: "2026-05-13T08:20:00Z", takenBy: "admin@acme.com" },
];

export const punchLabel: Record<PunchType, string> = {
  IN: "Clock In",
  OUT: "Clock Out",
  BREAK_IN: "Back from Break",
  BREAK_OUT: "Start Break",
};

export const weekTrend = [
  { day: "Mon", present: 6 },
  { day: "Tue", present: 7 },
  { day: "Wed", present: 5 },
  { day: "Thu", present: 8 },
  { day: "Fri", present: 6 },
  { day: "Sat", present: 4 },
  { day: "Sun", present: 3 },
];
