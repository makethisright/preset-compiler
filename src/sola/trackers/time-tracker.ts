import { solaTracker } from '../dsl.ts';

export const timeTrackerTracker = solaTracker({
  key: "time_tracker",
  name: "Time Tracker 🕰️",
  switchName: "on_time_tracker",
  switchLabel: "Time Tracker 🕰️",
  description: "The date, time of day and how long things take, so days don't blur.",
  optVar: "sola_opt_date",
  drawerOrder: 50,
  content: `{{if::{{var::on_time_tracker}}}}{{// Tracks the date, time of day, hours passed and the season, so days don't blur together in long roleplays.}}
{{trim}}
{{setvar::sola_opt_date::
## calendar and chronology tracker
goal: I track in-world calendar progression, time of day, and elapsed duration to prevent time compression.

### rules
* advance logically: short exchanges advance minutes; travel, labor, research, and rest consume real hours or days.
* calendar grounding: I ground season, temperature, and lighting in the current calendar date.

### output format
I append the following {{getvar::tracker_location}}:

<date>
Day: [Current story/campaign day, e.g., Day 9]
Calendar: [Season, Month/Year, or In-Universe Date, e.g., Mid-Autumn, 4th Year of the Eclipse]
Time: [Dawn / Morning / Afternoon / Dusk / Night / Midnight]
Elapsed: [Time passed since last beat, e.g., ~20 minutes, 5 hours on horseback, overnight]
Sola: [*{{getvar::sola_personality}}*]
</date>}}{{trim}}{{/if}}`,
});
