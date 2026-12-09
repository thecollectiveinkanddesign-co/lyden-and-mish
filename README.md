# Lyden & Mishke — Wedding Website

A responsive static wedding website designed for GitHub Pages.

## Included
- Elegant rustic-boho layout, responsive mobile navigation
- Live countdown to 26 June 2027
- Story timeline, venue details, dress code palette, accommodation links, sample schedule, FAQ, gift note
- RSVP form UI (requires a free form endpoint to actually collect submissions)

## Publish with GitHub Pages
1. Create a GitHub repository, for example `Lyden-Mishke-wedding`.
2. Upload `index.html`, `styles.css`, and `script.js` to the repository root.
3. In the repository open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for the deployment and use the Pages URL shown there.

## Connect RSVP submissions
The form intentionally does not claim to submit anything until an endpoint is configured.

1. Create a free form endpoint with a provider such as Formspree (check its current free-tier limits and privacy terms).
2. Copy your form endpoint URL.
3. In `index.html`, change:
   ```html
   <form id="rsvp-form">
   ```
   to:
   ```html
   <form id="rsvp-form" data-endpoint="https://formspree.io/f/YOUR_FORM_ID">
   ```
4. Replace the placeholder form ID with your actual endpoint. Test a submission and verify it arrives in the provider dashboard/email.
5. Consider whether collecting guest email, dietary needs, or other personal information is necessary; disclose how it will be used and delete it after the event.

## Personalise before sharing
- Replace the story paragraph with your own words if desired.
- Add ceremony time and RSVP deadline once confirmed.
- Confirm dress code, plus-one and children policies.
- Confirm venue accommodation and contact information; current links are search/map shortcuts, not endorsements or confirmed bookings.
- Add real engagement photos only after you have them and permission to publish them.
- This static site has no password protection. Anyone with the link can view it; do not put private banking details or sensitive guest data on the public page.

## Design notes
The hero and story art are CSS illustrations/placeholders, so the site works immediately without stock photos. Fonts load from Google Fonts with system fallbacks.
