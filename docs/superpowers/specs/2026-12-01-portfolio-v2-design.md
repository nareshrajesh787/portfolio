# Portfolio v2 design

Date: 2026-12-01. Status: approved in brainstorming; implementation on branch `portfolio-v2`.

## Goal and audience
A professional home that represents Naresh, aimed at research labs, internships, and (from fall 2027) college club
recruiting and professional internships. Engineering-led (applied ML + software), with leadership and business
clearly present. College admissions is a side benefit, not the target. High-school details must be easy to retire.

## Positioning
- Kicker: "Applied ML · Software Engineering · Atlanta".
- Headline about the person, not one project: ML and software systems, plus the teams/organizations he builds.
- No single project reads as his identity. Undercut and Sargassum get the most space; the others stay visible.
- Copy: concrete, with numbers. No private data (phone, SAT, family, demographics, essay).

## Structure
- Home: hero (identity, Work + CV buttons, InnovateATL photo panel with rotating caption), Now line (nonstop),
  recognition line, Selected work (4 equal rows), Experience & leadership with outcomes, Contact.
- Work (`/work`): two case-study cards (Undercut, Sargassum Forecast), ranked rows (LearnAI nonprofit tools,
  SpeechScore, Clarity), collapsed "More" (PeerPoint, EcoSearch, CS50 AI).
- Case studies (`/work/undercut`, `/work/sargassum-forecast`): one-line result, plain summary, key chart (native,
  site colours), how it works, what was fixed before testing, results, limitations / what's next, links.
- About: story (incl. business), experience with bullets, leadership & activities, honors, education, skills, outside.
- CV: nav link to the PDF; `/cv` redirects to it. Redirects: `/projects` -> `/work`, `/contact` -> `/#contact`.
- Dropped from the site: Costa, Myco, Outreach Desk.

## Visuals
Evolve the current dark + lime look. Keep the photo panel and Now rotation. Remove the grid background and the fake
browser-window dots on screenshots. Real figures from the work carry the imagery; light matplotlib figures appear as
captioned "paper figure" plates. A new type pairing is deferred to a side-by-side check.

## Maintenance
All content in `lib/content.ts`; projects carry a status (live / in progress / archived) and optional case study.
