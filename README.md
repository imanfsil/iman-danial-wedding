# Digital Wedding Invitation — Iman & Danial

A responsive, multi-screen digital wedding invitation built with plain HTML, CSS and JavaScript. It can be hosted free on GitHub Pages.

## Pages included
1. Interactive envelope cover
2. Wedding invitation card
3. Date with live countdown and Google Calendar link
4. Venue details with Google Maps and Waze links
5. Dress code and palette

## Before publishing
Open `script.js` and update:
- `dateTime` to the actual event start time (Malaysia time, UTC+8)
- `calendarStart` and `calendarEnd` to the correct calendar event time
- `address` to the full venue address

The venue photo is optional. Add your own image at `assets/venue-photo.jpg`. If no image is added, the location image area displays a neutral fallback colour.

Update the wording, names, dress code, colours and images in `index.html` and `style.css` as needed.

## Publish with GitHub Pages
1. Create a new GitHub repository, e.g. `wedding-invitation`.
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. GitHub will provide your public invitation URL.

No backend or paid hosting is required for this version.

## Notes
- Countdown uses the visitor's current device clock and counts down to the configured event timestamp.
- Google Calendar opens a pre-filled event for the guest to save.
- Maps and Waze links use the venue name and address configured in `script.js`.
- This starter version does not collect RSVPs or guest-specific names.

## Wedding palette
The current visual theme follows the supplied moodboard: deep olive (#3F473B), sage (#ADB59B), moss green (#8D9A59), earthy brown (#665237), and warm ivory (#F3EFE6).
