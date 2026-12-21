# وجهتك — Wjhatk app

A phone-first web app for planning a day in a city: one question per screen, a one-day plan around calculated prayer times, and simple editing. It starts with Al-Madinah (all places, bus routes and prayer times are for Madinah now); more cities are planned.

## Pages

| File | Screen |
|---|---|
| `index.html` | Home: plan a trip, my trip, survey, about the project |
| `plan.html` | Day planner, one question per screen (7 screens: day and hours, stay and transport, interests, budget, food (meals and cuisines), tour guide, review). Prayers are at Masjid an-Nabawi only when the visitor is within 1.5 km of it, otherwise at the nearest historic mosque (the planner's `mosques` rows, which are never offered as visits, plus mosques in places.js) if it is within 2.5 km and 20 minutes, otherwise at the nearest mosque (`prayPlan()` in engine.js). A Haram visit is always placed around a prayer there. Interests: haram, heritage (seerah, historic sites and museums), shop, parks (parks, nature and date farms), fun. Food is not an interest: meals are chosen in the food step, and each meal goes to one restaurant or café near where the visitor is (mealPlace), with the travel there counted. Outdoor places (parks, nature, farms, open historic sites) are kept out of 12–4 pm, out of the midday heat. The "fun" interest covers the cinema, bowling, billiards and indoor amusement centres (locations and ratings from Google Maps, December 2026; opening hours approximate). Restaurant suggestions follow the chosen cuisines (`CUIS` in engine.js, `mealPick()` in places.js). The trip page can save the day as a PNG image drawn on a canvas (`exportImg()` in trip.js).. The tour guides are random sample names, ratings and prices made in `newGuides()` in plan.js; the hourly rate follows the budget. |
| `trip.html` | My day plan; tap an activity to edit it, or add one of the "more ideas" |
| `survey.html` | Visitor survey, one question per screen |
| `project.html` | Project file: 11 sections, one per screen, plus a printable report |

## Where to change things

- **Places, locations, opening hours, costs:** `js/engine.js`, the `PL` list at the top. Hours that differ on a certain weekday (for example Friday, when many places open after Jumu'ah) go in `DAY_HOURS` just below it; `null` means closed that day. All values are approximate and need checking by the team.
- **City buses (Madinah Bus):** `js/buses.js` holds every route and stop from the official map (https://madinahbus.mda.gov.sa/Maps), plus the fare. When someone plans with "I use the city buses", the trip screen picks a real route (one change at most) and shows where to walk, which route to take, and where to get off. Every activity also shows its nearest stop. The trip finder is the "Madinah Bus trips" section of `js/engine.js`. Routes that do not run 24 hours are assumed to start at 6:00 am, because the map gives their hours per day but not their start time.
- **Wording (Arabic and English):** `js/common.js`, the `L` dictionary.
- **Online survey link:** `js/common.js`, set `SURVEY_URL` to your Google Form link.
- **Project content:** `project.html`.
- **Colours and layout:** `css/app.css`.
- After changing any file on a hosted copy, change `VERSION` in `sw.js` (for example `wjhatk-v2`) so phones pick up the update.

## Opening it

- On a computer: double-click `index.html`. Everything works except offline mode and "install to home screen", which need the app to be hosted over https.
- On phones: host the whole folder on any static host (for example GitHub Pages or Netlify). Then open the link on the phone and choose "Add to Home Screen" to use it like an app.

Saved trips and survey answers stay on each device (browser storage). Collect real survey answers with the Google Form.
