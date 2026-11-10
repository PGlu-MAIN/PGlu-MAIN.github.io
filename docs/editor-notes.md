# Editor notes

Reference for volunteer editors of the parish website. Source for the editor training
module. Updated in the same commit as any change that affects editing.

## How editing works
- Editing screen: `/admin` on the website.
- Changes become visible on the site a few minutes after publishing.
- Every change is kept in the site's history and can be undone.

## Collections in /admin
<!-- One section per collection, added as each is built. Template:

### <Polish label in /admin> (<collection name>)
- Controls: what this changes on the site
- Appears on: page(s) and position
- Fields:
  | Polish label | What to enter | Example |
- Common mistakes:
- How to undo:
-->

### Ogłoszenia (announcements)
- Controls: the weekly parish announcements.
- Appears on: homepage tab "Ogłoszenia" (newest entry only) and the page Ogłoszenia i intencje (all entries, newest first).
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Tytuł | Title of the weekly announcements | Ogłoszenia duszpasterskie, 33. niedziela zwykła |
  | Data | Sunday the announcements are for | 15 listopada 2026 |
  | Treść | The announcements as a list | – punkt 1 |
- Common mistakes: a wrong date makes an older entry appear as the newest; a sample title starting with "PRZYKŁAD" left on the live site.
- How to undo: restore the previous version from the site history, or delete the entry.

### Intencje mszalne (intentions)
- Controls: Mass intentions for one week.
- Appears on: homepage tab "Intencje mszalne" (newest entry only) and the page Ogłoszenia i intencje.
- Fields: same as Ogłoszenia (Tytuł, Data, Treść); the list holds one line per Mass (day, time, intention).
- Common mistakes: forgetting to add the new week; wrong date.
- How to undo: restore the previous version from the site history, or delete the entry.

## Change log for training
<!-- One line per change that affects editors: date – area – what editors do differently. -->
- 2026-11-10 – Schedule – Mass, confession, anointing and office hours are kept in one data file and shown on the Mass times page, the Contact page and the English pages; changing a time once changes it everywhere. Each entry has a Polish and an English wording.
- 2026-11-10 – Pages – Sacrament, About, Pastors, Council, Catechesis and Polish School pages are Markdown files in the pages folder; each is edited as one text field with headings and lists.
- 2026-11-10 – Groups – Each parish group is one Markdown file (name, order, meeting time, contact, description). Groups without a contact person or description carry a demo-only "do sprawdzenia" field.
- 2026-11-10 – Sample content – Announcements, Mass intentions, bulletins (with PDF), news and events exist as sample entries whose titles start with "PRZYKŁAD". Editors replace or delete them before the site goes live.
- 2026-11-10 – Announcements and intentions – A new entry per week; the newest by date is shown on the homepage tabs, older ones stay on the Ogłoszenia i intencje page.
