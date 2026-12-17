# Editor notes

Reference for volunteer editors of the parish website. Source for the editor training
module. Updated in the same commit as any change that affects editing.

## How editing works
- Editing screen: `/admin` on the website. Left menu sections: Aktualności, Aktualności – ogłoszenia, Aktualności – wydarzenia, Biuletyn, Grupy parafialne, Strony, Ustawienia.
- To change something: open the section, open the entry (or press the "＋" button for a new one), change the fields, press "Opublikuj", then "Opublikuj teraz".
- Signing in online: each editor is invited by e-mail from the DecapBridge dashboard and sets up their own login; no GitHub account is needed. Sign-in details are never shared between editors.
- Offline demo on the laptop: the button "Zaloguj się" opens the screen without a password.
- Every saved change is recorded in the site history with the editor's name (never the e-mail).
- Changes become visible on the site a few minutes after publishing (on the demo: within seconds).
- Every change is kept in the site's history and can be undone.
- Dates are picked from a calendar and shown as DD.MM.YYYY.
- Text boxes ("Treść", "Opis") offer bold, italic, link, headings, lists and a picture button ("Obraz"); the picture dialog asks for a short description (alt text).
- Photos: upload JPG or PNG straight from a phone; the site makes small, fast versions automatically. Every photo field has an "Opis zdjęcia": a short description of what the photo shows, read aloud to blind visitors. Use only photos the parish owns; for photos where people can be recognised, especially children, follow the diocese's consent rules.
- All uploaded files are listed under "Multimedia" at the top of the editing screen.
- The yellow "do sprawdzenia" notes seen in the demo are written as `{% check %} ... {% endcheck %}` in page text; editing the page keeps them; they are removed before the site goes live.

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

### Aktualności – ogłoszenia (announcements)
- Controls: the weekly parish announcements.
- Appears on: the top of the Aktualności page (newest in full, older ones folded under "Wcześniejsze ogłoszenia").
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Tytuł | Title of the weekly announcements | Ogłoszenia duszpasterskie, 33. niedziela zwykła |
  | Data | Sunday the announcements are for | 15 listopada 2026 |
  | Treść | The announcements as a list | – punkt 1 |
- Common mistakes: a wrong date makes an older entry appear as the newest; a sample title starting with "PRZYKŁAD" left on the live site.
- How to undo: restore the previous version from the site history, or delete the entry.

### Biuletyn (bulletins)
- Controls: the weekly bulletin archive.
- Appears on: page Biuletyn (all entries, newest first).
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Tytuł | Title of the bulletin | Biuletyn, 33. niedziela zwykła |
  | Data | Sunday of the bulletin | 15 listopada 2026 |
  | Plik PDF | The bulletin PDF, uploaded in the editor | biuletyn-2026-11-15.pdf |
- Large PDFs (over 1.5 MB) are shrunk automatically when the site is published; the uploaded original is kept. Saving the PDF as "minimum size" / "Reduce File Size" before uploading is still best.
- Common mistakes: forgetting to upload the PDF (the link then leads nowhere); wrong date.
- How to undo: restore the previous version from the site history, or delete the entry.

### Aktualności (news)
- Controls: news items.
- Appears on: the "Aktualności" part of the Aktualności page (all, newest first) and the three newest as cards on the homepage.
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Tytuł | Headline | Rekolekcje adwentowe |
  | Data | Publication date | 9 listopada 2026 |
  | Skrót | One or two sentences, shown on the homepage card | Zapowiedź rekolekcji. |
  | Zdjęcie (opcjonalne) | A photo shown on the homepage card and above the text on Aktualności | – |
  | Opis zdjęcia | What the photo shows, in a few words | Chór podczas Pasterki |
  | Treść | Full text, shown on the Aktualności page | – |
- Common mistakes: empty Skrót leaves an empty card; very long Skrót makes the card tall.
- How to undo: restore the previous version from the site history, or delete the entry.

### Aktualności – wydarzenia (events)
- Controls: upcoming parish events.
- Appears on: the "Nadchodzące wydarzenia" part of the Aktualności page, soonest first.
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
  | Zdjęcie grupy (opcjonalne) | A photo shown at the top of the group's card | – |
  | Opis zdjęcia | What the photo shows, in a few words | Ministranci przy ołtarzu |
  | Termin spotkań | When the group meets | soboty 11:00–1:00 |
  | Kontakt | Contact person or e-mail | – |
  | Uwaga do sprawdzenia | Note for reviewers; visible only in the demo | brak osoby kontaktowej |
- Common mistakes: leaving Kontakt empty (the card then shows no contact); two groups with the same Kolejność.
- How to undo: restore the previous version from the site history, or delete the entry.

### Strony (pages)
- Controls: pages that consist of text: the six sacrament pages and Sakramenty, O nas, Duszpasterze i Siostry, Rada parafialna i finansowa, Katecheza, Szkoła Języka Polskiego.
- "Rada parafialna i finansowa" has no page of its own: its text appears on the Grupy parafialne page, under the tab "Rada parafialna i finansowa".
- Appears on: the page with the same name (address cannot be changed).
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Tytuł | Page heading | Bierzmowanie |
  | Zdjęcie pod tytułem (opcjonalne) | A photo shown under the page heading | – |
  | Opis zdjęcia | What the photo shows, in a few words | Chrzcielnica w kościele |
  | Treść | The page text with headings, lists, links and pictures | – |
- Not editable here: Msze Święte i spowiedź, Kontakt, Aktualności, Biuletyn, Grupy parafialne, Wideo and Wspieraj parafię. Their content comes from the other sections.
- Common mistakes: deleting a heading level so the page structure breaks (use "Nagłówki" instead of bold text for headings); pasting text with odd formatting from Word (paste as plain text).
- How to undo: restore the previous version from the site history.

### Ustawienia – Strona główna – zdjęcie (settings, home)
- Controls: the large photo at the top of the homepage.
- Appears on: homepage top. On computers the photo fills the area right of the dark panel with the parish name and Sunday Masses, so the middle of the photo is never covered; on phones the panel lies over the photo.
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Zdjęcie na górze strony głównej | A wide (landscape) photo; without one the drawn church picture is shown | zdjecie-kosciola-panoramiczne.jpeg |
  | Opis zdjęcia | What the photo shows | Wnętrze kościoła: ołtarz z obrazem Matki Bożej Częstochowskiej |
  | Kadrowanie | Which part of the photo stays visible when the whole photo does not fit (computers and phones): Środek, Lekko w lewo, Lekko w prawo, Lewa strona, Prawa strona, Góra, Dół | Lekko w lewo |
- Common mistakes: a tall (portrait) photo, which is cropped heavily; leaving Opis zdjęcia empty.
- How to undo: choose the previous photo again under "Zmień zdjęcie" (uploaded photos stay in Multimedia), or restore the previous version from the site history.

### Ustawienia – Wspieraj parafię – ofiary (settings, give)
- Controls: the Wspieraj parafię page: online giving, Text to Give and the QR code. Giving itself happens on Pushpay; the parish site takes no payments.
- Appears on: page Wspieraj parafię (also reached from the homepage button and quick link).
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Tekst na górze strony | One or two sentences of thanks or explanation | Dziękujemy za każdą ofiarę na rzecz parafii. |
  | Adres strony ofiar online | The Pushpay giving link | https://pushpay.com/g/parisholc |
  | Kod SMS | The keyword for Text to Give | OLOC |
  | Numer SMS | The Text to Give number | (833) 921-6904 |
  | Kod QR | The QR image from Pushpay | pushpay-qr.jpg |
  | Opis kodu QR | What the QR code does, for blind visitors | Kod QR prowadzący do strony ofiar parafii w serwisie Pushpay |
- Common mistakes: uploading a QR code for a different page; a giving link without https://. After changing the QR code, scan it from the live page with a phone to confirm it opens the parish's Pushpay page.
- How to undo: restore the previous version from the site history; the earlier QR image stays in Multimedia.

### Ustawienia – Dane parafii (settings, site)
- Controls: parish name, address, phone, e-mail, pastoral care, the readings link, the registration form and the YouTube channel.
- Appears on: footer, Kontakt, Zapis do parafii, Wideo, header and the pages that quote these data.
- Fields:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Nazwa parafii | Parish name | Parafia Matki Bożej Częstochowskiej |
  | Miejscowość | Town and state | Sterling Heights, MI |
  | Adres | Street address | 3100 18 Mile Rd., Sterling Heights, MI 48314 |
  | Telefon, E-mail | Contact details | (586) 977-7267 |
  | Opieka duszpasterska | Order caring for the parish | Towarzystwo Chrystusowe |
  | Adres strony z czytaniami na dziś | Full link starting with https:// | https://mateusz.pl/czytania/2026/ |
  | Formularz zapisu do parafii (PDF) | The registration form file, uploaded in the editor; shown inside the page Zapis do parafii and offered for download | formularz-zapisu-do-parafii.pdf |
  | Media społecznościowe | One entry per profile: Serwis (e.g. Facebook), Tekst linku, Adres (full https:// link). Shown in the footer and on Kontakt | Facebook – Parafia na Facebooku – https://www.facebook.com/parisholc |
  | Adres kanału YouTube | Link to the channel's streams page, used for the button on the Wideo page | https://www.youtube.com/@OurLadyOfCzestochowaSterlingHt/streams |
  | Identyfikator kanału YouTube | Channel ID starting with UC; the Wideo page player uses it to show the channel's live streams. Change only if the parish moves to another channel | UCeKfQVUUGkRQCDYBaegh6Yw |
- Common mistakes: a link without https://; changing the channel address without changing the channel ID (the player and the button then show different channels).
- How to undo: restore the previous version from the site history.

### Ustawienia – Godziny Mszy, spowiedzi i biura (settings, schedule)
- Controls: all Mass, confession, anointing and office hours.
- Appears on: homepage banner (Sunday Masses only), Msze Święte i spowiedź, Kontakt, footer (office hours).
- Fields: five groups (Msze Święte niedzielne, Msze Święte w tygodniu, Spowiedź, Namaszczenie chorych, Biuro parafialne). Each has a Nagłówek and a list of Pozycje with:
  | Polish label | What to enter | Example |
  | --- | --- | --- |
  | Dzień | Day or days | Niedziela |
  | Godzina | Time | 9:00 am |
  | Uwaga | Short remark | po polsku |
  | Uwaga do sprawdzenia | Review note, visible only in the demo | – |
  | Pomiń w skrócie na stronie głównej | Tick to leave the item out of the Sunday Mass list in the homepage banner | – |
- Common mistakes: leaving "Dzień" empty; typing the time in a different style from the other entries.
- How to undo: restore the previous version from the site history.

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
- 2026-11-10 – Editing screen – /admin is available with all sections in Polish; page texts, settings and schedule are editable there too. Editors use "Opublikuj" → "Opublikuj teraz" to save.
- 2026-11-29 – Parish data – The fax number is no longer published; the Faks field is removed from Dane parafii.
- 2026-11-29 – Language – The site is Polish only; the English pages and every English (po angielsku) field in Godziny and Dane parafii are removed.
- 2026-11-29 – Aktualności – Mass intentions are no longer published. Announcements, events and news now share one page, Aktualności; in /admin their sections are named "Aktualności – ogłoszenia", "Aktualności – wiadomości" and "Aktualności – wydarzenia". The homepage shows the newest announcement instead of the two tabs.
- 2026-11-29 – Video – The Wideo page shows the parish YouTube channel's live streams (newest first) and a button to the channel; the old playlist address is replaced by the channel address and channel ID.
- 2026-11-29 – Registration form – The parish registration form (PDF) is hosted on the site and shown inside the new page Zapis do parafii (menu and quick links). It is replaced by uploading a new PDF in Dane parafii.
- 2026-11-29 – Translation – An "English" button in the header translates the page in place in browsers that have a built-in translator (recent Chrome on computers); other browsers show a short tip for their own Translate feature. Editors write Polish only; nothing is translated by hand.
- 2026-11-29 – Social media – The parish Facebook page is linked in the footer and on Kontakt; profiles are added or changed under Media społecznościowe in Dane parafii.
- 2026-11-29 – Sign-in – Online editing of the demo (pglu-main.github.io/admin) works through DecapBridge; editors receive an e-mail invitation and use their own login.
- 2026-12-11 – Bulletins – Large bulletin PDFs are shrunk automatically when the site is published (images at 150 dpi); visitors download the small version.
- 2026-12-11 – Photos – Photo fields added: homepage photo (Ustawienia – Strona główna – zdjęcie), news photo, group photo, photo under a page title, and a picture button in every text box. Photos are resized automatically for fast loading.
- 2026-12-11 – Homepage – Sunday Mass times on the homepage are a list, one line per day; on computers the homepage photo sits beside the text panel instead of behind it.
- 2026-12-11 – Homepage – On computers the text panel sits near the left edge and the banner is shorter, so more of a panoramic photo shows; Kadrowanie gained "Lekko w lewo" and "Lekko w prawo".
- 2026-12-11 – Homepage – Below the photo banner the homepage shows only the three newest news cards and the quick links; Mass times, announcements, the bulletin and events are on their own pages.
- 2026-12-11 – Naming – "Wiadomości" is now called "Aktualności" everywhere: the homepage heading, the news part of the Aktualności page and the /admin section (listed first).
- 2026-12-11 – Groups – The parish council (Rada parafialna i finansowa) moved onto the Grupy parafialne page, reached by a tab at the top; its separate page and menu item are removed. Its text is still edited under Strony.
- 2026-12-11 – Giving – The Wspieraj parafię page shows online giving (Pushpay), Text to Give and a QR code; the details are edited under Ustawienia – Wspieraj parafię – ofiary.
- 2026-12-16 – Readings – The "Czytania na dziś" menu link now opens the daily readings calendar at mateusz.pl; the link is edited under Ustawienia – Dane parafii.
