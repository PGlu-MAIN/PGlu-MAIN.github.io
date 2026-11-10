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

### Biuletyn (bulletins)
- Controls: the weekly bulletin archive.
- Appears on: page Biuletyn (all entries, newest first) and the homepage block "Najnowszy biuletyn".
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Tytuł | Title of the bulletin | Biuletyn, 33. niedziela zwykła |
  | Data | Sunday of the bulletin | 15 listopada 2026 |
  | Plik PDF | The bulletin PDF, uploaded in the editor | biuletyn-2026-11-15.pdf |
- Common mistakes: forgetting to upload the PDF (the link then leads nowhere); wrong date.
- How to undo: restore the previous version from the site history, or delete the entry.

### Aktualności (news)
- Controls: news items.
- Appears on: page Aktualności (all, newest first) and the three newest as cards on the homepage.
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Tytuł | Headline | Rekolekcje adwentowe |
  | Data | Publication date | 9 listopada 2026 |
  | Skrót | One or two sentences, shown on the homepage card | Zapowiedź rekolekcji. |
  | Treść | Full text, shown on the Aktualności page | – |
- Common mistakes: empty Skrót leaves an empty card; very long Skrót makes the card tall.
- How to undo: restore the previous version from the site history, or delete the entry.

### Wydarzenia (events)
- Controls: upcoming parish events.
- Appears on: page Wydarzenia and the homepage block with upcoming events, soonest first.
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Tytuł | Name of the event | Rekolekcje adwentowe |
  | Data | Day of the event | 6 grudnia 2026 |
  | Godzina | Time, as free text | po Mszach św. |
  | Miejsce | Place, as free text | kościół parafialny |
- Common mistakes: wrong year in the date; expecting a past event to stay visible (events disappear after their date, after the next daily rebuild).
- How to undo: restore the previous version from the site history; to bring back a past event, change its date.

### Grupy parafialne (groups)
- Controls: one card per parish group.
- Appears on: page Grupy parafialne, ordered by Kolejność.
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Nazwa | Group name | Koło Biblijne |
  | Kolejność | Number; smaller numbers come first | 1 |
  | Opis | Short description | Studium Pisma Świętego. |
  | Termin spotkań | When the group meets | soboty 11:00–1:00 |
  | Kontakt | Contact person or e-mail | – |
  | Uwaga do sprawdzenia | Note for reviewers; visible only in the demo | brak osoby kontaktowej |
- Common mistakes: leaving Kontakt empty (the card then shows no contact); two groups with the same Kolejność.
- How to undo: restore the previous version from the site history, or delete the entry.

## Change log for training
<!-- One line per change that affects editors: date – area – what editors do differently. -->
- 2026-11-10 – Schedule – Mass, confession, anointing and office hours are kept in one data file and shown on the Mass times page, the Contact page and the English pages; changing a time once changes it everywhere. Each entry has a Polish and an English wording.
- 2026-11-10 – Pages – Sacrament, About, Pastors, Council, Catechesis and Polish School pages are Markdown files in the pages folder; each is edited as one text field with headings and lists.
- 2026-11-10 – Groups – Each parish group is one Markdown file (name, order, meeting time, contact, description). Groups without a contact person or description carry a demo-only "do sprawdzenia" field.
- 2026-11-10 – Sample content – Announcements, Mass intentions, bulletins (with PDF), news and events exist as sample entries whose titles start with "PRZYKŁAD". Editors replace or delete them before the site goes live.
- 2026-11-10 – Announcements and intentions – A new entry per week; the newest by date is shown on the homepage tabs, older ones stay on the Ogłoszenia i intencje page.
- 2026-11-10 – Bulletins and news – One entry per bulletin (with PDF) and per news item; the newest are shown on the homepage automatically.
- 2026-11-10 – Events and groups – Events are listed by date and drop off automatically after the day; groups appear as cards ordered by the Kolejność number.
- 2026-11-10 – Homepage – The homepage is assembled automatically from the schedule, newest announcements and intentions, newest bulletin, three newest news items and upcoming events; editors do not edit the homepage itself. Sunday Mass times in the top banner come from the schedule; an entry marked to hide in the summary is skipped there.
- 2026-11-10 – Design – The hero picture on the homepage is a drawn placeholder (src/images/hero.svg). A parish-owned photo can replace it later; editors do not change it in /admin.
