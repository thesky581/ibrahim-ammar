# Ibrahim Ammar — portfolio

Live site: https://ibrahim-ammar.vercel.app/ (also mirrored at https://thesky581.github.io/ibrahim-ammar/)

- `masar/` — Masar, a graduation planner: mark the courses you've passed and it plans every semester to graduation, proves when no faster plan exists, and shows which failed course would delay you. It reads a student's own study plan and transcript (pasted text or PDF) and builds a clash-free timetable for next semester. `masar/tests.html` checks it against an exact search on 500 random degrees.
- `marsad/` — Marsad, self-service analytics: load a CSV (or the generated café sample), get automatic findings and build charts from a plain-English sentence. Every chart is a SQL query run on Sijill.
- `expiry/` — Expiry Keeper, a renewal tracker for family documents in the UAE: status by date, checklists, warnings when one document blocks another, and .ics calendar reminders. `expiry/tests.html` has 12 checks.
- `himma/` — Himma, an automated Instagram content pipeline (code in thesky581/himma-posts): Python makes the Reels, GitHub Actions schedules them, Telegram delivers them for a final check.
- `postpal/` — Postpal, an AI agent a shop owner chats with in Telegram to run their Instagram. The page shows a real test chat (made-up shop). Code lives in its own folder (`C:\Claude\postpal`). Style: Manrope, plum #55287D, pink #E0336E.
- `3d/` — "Ibrahim's island": a low-poly 3D island (Three.js from a CDN) where every project is a little place with a character that talks when tapped. The normal home page stays the main one and links here as "3D view".
- `tabur/` — Tabur, a staffing simulator for service centres: discrete-event simulation of a full day plus an optimiser for the smallest team that meets a waiting target. `tabur/tests.html` checks it against queueing-theory formulas.
- `sql/` — Sijill, a relational database engine written from scratch: SQL parser, query planner (indexes, hash joins, filter pushdown, cached correlated subqueries), transactions. `sql/tests.html` runs 73 automated tests.
- `crm/` — Reachbook, an influencer brokerage cockpit: screening rules, sponsor mining, hot-lead brands with generated pitch emails, creator–brand fit scores, a 12-step playbook and a pipeline. All records are generated demo data.
- `chess/` — chess with an engine written from scratch (alpha-beta search, perft-verified move generation)
- `falaj/` — original water-channel puzzle with generated, always-solvable levels
- `xo/` — tic-tac-toe with a three-mark "fading" mode and a minimax opponent

Plain HTML, CSS and JavaScript. No build step, no libraries. Each project has its own look: Bauhaus home, a transit-map Masar, a clean analytics-workspace Marsad, a light operations-board Tabur, an old-library Sijill and a neubrutalist Reachbook.
