# Dar Rifat — first website prototype

A static, responsive front-page prototype for reviewing Dar Rifat's public-facing identity, programme descriptions and student-life information. It is built with React, TypeScript and Vite. It does not collect personal information and does not provide registration, student accounts, payments or administration features.

## Run locally

1. Install Node.js 20 or newer.
2. In this project folder, run `npm install`.
3. Run `npm run dev` and open the local address printed in the terminal.
4. To create and preview a static build, run `npm run build`, then `npm run preview`.

Programme names, study times, fees, team names and activity lists are kept in `src/data/siteContent.ts`. Page sections and page copy are in `src/App.tsx`; visual styling is in `src/styles.css`.

## Temporary static deployment

### GitHub Pages

The included `.github/workflows/deploy.yml` builds and deploys the `main` branch to GitHub Pages. After you upload this project to a GitHub repository:

1. Open the repository's **Settings → Pages**.
2. Set the build and deployment source to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from **Actions**).

Vite is configured with relative asset paths so the build works under a GitHub project URL. The deployed page is a static preview; no server or backend is included.

### Manual preview

Run `npm run build`, then upload the generated `dist` folder to a static hosting service such as Netlify Drop or Cloudflare Pages. No account connection is required by this project; choose a host and follow its current upload instructions.

## Details to confirm with the Sheikh

- Whether Hifẓ fees of USD 140 (full-time) and USD 95 (part-time) are correct, what period they cover, and whether any further fee information should be shown. The online option has 30-minute lesson slots; no fee was supplied.
- The hostel fee is listed in the brief as USD 280, but its billing period is unknown. The site therefore asks families to enquire rather than presenting a fee amount.
- Confirm the course descriptions and exact scope of the Azhar Curriculum, Qirāʾāt completion pathways, commentaries and Tajwīd texts.
- Confirm the listed daily hostel periods, what supervision/activity means for each period, and details of the handbook and agreement intended to be available.
- Confirm names, spellings, roles and whether any approved biographies or photographs should be added for the principal, director, instructors and trustees.
- Confirm enrichment details, including the wording of the 2024 start, weekly football, which activities are monthly, and the description of educational trips.
- Confirm the institution's location, contact details, enquiry destination, admissions process and when an approved interest-registration route should be added.
- Confirm whether any programme or hostel fees, enrolment information, age groups or entry requirements should be displayed. None have been inferred here.
- Confirm whether the site should link to `https://apply.darhaniyyah.org/`. This prototype does not link to it or imply an affiliation.
- Confirm whether online payments are still planned for a later phase. Stripe is not connected here.

## Notes

- The hero and student-life art are original CSS compositions stored in the project stylesheet; there are no remote stock images or image dependencies.
- Google Fonts are referenced for editorial typography. If the hosted page cannot reach Google Fonts, the design falls back to local system serif and sans-serif fonts.
- No API keys, paid service integrations, live forms, payment processing, student portal or admin CMS are included.
