# Deepesh & Shalini — Wedding Invitation

A complete, mobile-first wedding invitation website. It opens with golden gates, then reveals the couple, a scratch-to-reveal date, a live countdown, the celebrations, story, families, venue, gallery, music, and a WhatsApp share.

All wedding details live in one file: `config.js`.

## View it on your computer

From this folder, start a local server:

```bash
cd wedding-invitation
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

Use a local server rather than opening the file directly, so music, fonts, and maps behave the way they will online.

## Change the wedding details

Edit `config.js`, then refresh the page.

| What to change | Where |
| --- | --- |
| Names | `groom.fullName`, `bride.fullName` |
| Wedding date and time | `weddingDate` as `"2026-12-18T19:00:00"` (local time, no timezone suffix) |
| Scratch-card wording | optional `dateLabel` and `weddingTimeLabel` |
| Haldi, Mehendi, Sangeet, Wedding, Reception | `events` — date, time, venue, description, `mapUrl` |
| Story | `story` |
| Family names | `families` |
| Venue, address, directions, map | `venue` |
| Couple photograph | `coupleImage` |
| Gallery | `gallery` |
| Music | `music.src` and `music.title` |
| Link used in the WhatsApp message | `websiteUrl` (leave empty to use the page address) |

Empty dates, times, and venues stay as “To be announced”. Nothing is invented for you.

If you change the names, also update the `<title>` and Open Graph tags in `index.html`. Those link previews are read before JavaScript runs.

### Date format

```js
weddingDate: "2026-12-18T19:00:00"
```

That is 18 December 2026 at 7:00 PM in the visitor’s local time. Include the time so the countdown matches the ceremony. A date alone (`"2026-12-18"`) counts down to midnight.

### Google Maps

- **Get Directions:** paste a normal Maps link into `mapUrl` (for each event) or `venue.mapLink`.
- **Embedded map:** in Google Maps choose Share → Embed a map, then paste the `src` URL — or the whole iframe — into `venue.mapEmbed`.

### Photographs

Replace the illustrations in `assets/images/` with your own JPG or PNG files, then point `coupleImage`, `venue.image`, and `gallery` at those files. Square-ish portraits work best in the couple frame (about 4:5). Gallery images also suit 4:5.

### Music

`assets/music/wedding.mp3` is an original soft instrumental so the player works immediately. Replace that file with a song you have the rights to use, keep the same filename, or change `music.src`.

Music starts only after a guest presses **Open Wedding Invitation**. The floating buttons pause and mute it. Playback loops.

### WhatsApp

The share button opens WhatsApp with this message, using the names and link from `config.js`:

> With immense joy, we invite you to celebrate the wedding of Deepesh & Shalini.
>
> Your presence and blessings will make our special day even more memorable.
>
> We look forward to celebrating with you!
>
> Wedding Invitation: [your page address]

To override the wording, set `shareMessage` in `config.js`. You can use `{{groom}}`, `{{bride}}`, and `{{url}}`.

## Publish on GitHub Pages

GitHub Pages serves the repository root (or the `docs` folder). This project already includes a `.nojekyll` file so every asset is published.

1. Create a new GitHub repository.
2. Upload the **contents** of this `wedding-invitation` folder so `index.html` is at the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. After a minute, open the Pages URL GitHub shows. Put that URL in `websiteUrl` if you want the shared message to always use it.

The invitation is static. It does not need a database or a build step.

## Sections

1. Cinematic welcome and golden gates
2. Couple introduction
3. Scratch card for the date
4. Live countdown
5. Haldi, Mehendi, Sangeet, Wedding Ceremony, Reception
6. Story timeline
7. Family invitation
8. Venue and map
9. Gallery with lightbox
10. Music
11. WhatsApp sharing
12. Closing thank-you

Animations respect **Reduce Motion** in the operating system.
