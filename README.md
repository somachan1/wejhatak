# وجهتك · Wjhatk

A university entrepreneurship project: a phone-first day planner for visitors to Al-Madinah, in Arabic and English.

The visitor answers seven short questions, one per screen (weekday or Friday and from–to hours, where they stay and whether they use buses or a car, interests, budget, meals and cuisines, an optional tour guide), and gets an editable plan for that day. The plan is built around calculated prayer times, each place's opening hours and real Madinah Bus routes, and can be saved as an image.

## What is in this repository

| Path | What it is |
| --- | --- |
| [`wjhatk-app/`](wjhatk-app/) | The app: plain HTML, CSS and JavaScript, no build step. See [its README](wjhatk-app/README.md). |
| `مشروع ريادة الأعمال .pdf` | The entrepreneurship project study |
| `دراسة_الجدوى_الشاملة_…pdf` | The feasibility study |
| `medina_places_research.html` | Research on places to visit in Madinah |
| `madinah_bus_stations.csv` | Madinah Bus stops and routes used by the app |
| `نص_العرض.md` | Presentation script |

## Run it

Open `wjhatk-app/index.html` through any static web server, for example:

```
cd wjhatk-app
python -m http.server 8000
```

then visit http://localhost:8000. The offline mode (service worker) needs a server; opening the file directly also works without it.
