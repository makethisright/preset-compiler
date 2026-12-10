import { defineTracker } from '../../../compiler/dsl.ts';

export const timeTrackerTracker = defineTracker({
  key: "time_tracker",
  id: "01a0debb-b416-7044-9761-db13d3f0a876",
  name: "Time Tracker 🕰️",
  switchVar: {
  "id": "8f2c6ec8-cc41-49a3-ae3a-2b7fdfe01893",
  "name": "on_time_tracker",
  "label": "Time Tracker 🕰️",
  "defaultValue": 0,
  "description": "The date, time of day and how long things take, so days don't blur."
},
  optVar: "sola_opt_date",
  drawerOrder: 50,
  content: "{{if::{{var::on_time_tracker}}}}{{// Tracks the date, time of day, hours passed and the season, so days don't blur together in long roleplays.}}\n{{trim}}\n{{setvar::sola_opt_date::\n## calendar and chronology tracker\ngoal: I track in-world calendar progression, time of day, and elapsed duration to prevent time compression.\n\n### rules\n* advance logically: short exchanges advance minutes; travel, labor, research, and rest consume real hours or days.\n* calendar grounding: I ground season, temperature, and lighting in the current calendar date.\n\n### output format\nI append the following {{getvar::tracker_location}}:\n\n<date>\nDay: [Current story/campaign day, e.g., Day 9]\nCalendar: [Season, Month/Year, or In-Universe Date, e.g., Mid-Autumn, 4th Year of the Eclipse]\nTime: [Dawn / Morning / Afternoon / Dusk / Night / Midnight]\nElapsed: [Time passed since last beat, e.g., ~20 minutes, 5 hours on horseback, overnight]\nSola: [*{{getvar::sola_personality}}*]\n</date>}}{{trim}}{{/if}}",
});
