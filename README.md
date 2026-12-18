# Kaushal Kaurav — Portfolio Quest

A recruiter-friendly developer portfolio with a playable 2D world, built with **React 19, TypeScript, Vite and CSS**. Seven exploration stations give visitors 700 XP, while ordinary navigation and a résumé link allow recruiters to skip the game.

## Run locally
Install Node.js 22+ and npm. Then:

```sh
npm ci
npm run dev
```

Open the localhost address printed by Vite. To check and build:

```sh
npm run test
npm run typecheck
npm run build
npm run preview
```

## Architecture
- `src/data/profile.ts`: editable profile, skills, experience, real projects, contact links, and resume path.
- `src/components/Quest.tsx`: keyboard, pointer and station-based movement; pixel terrain; station dialogues; XP HUD.
- `src/lib/quest.mjs`: pure quest rules and progress validation, covered by Node tests.
- `src/components/ProjectCard.tsx`: project concept illustrations (not actual screenshots), descriptions and GitHub links.
- `src/components/Modal.tsx`: native accessible dialog with focus restoration.
- `src/styles.css`: responsive professional visual system and reduced-motion support.
- `public/`: original illustrated character, favicon and optional résumé PDF.

## Customize
Set real email, LinkedIn, additional responsibilities and confirmed technical skills in `src/data/profile.ts`. Existing public GitHub repositories are documented as prototypes/development projects rather than production systems. Supply screenshots if you want actual product imagery and fill each project's optional `demo` URL. Upload the official PDF to `public/resume.pdf`, and set `resumeUrl: 'resume.pdf'`. An explicitly labeled text profile draft is available until then.

## Privacy / storage
The portfolio has no form that submits data, no login, and no server database. Quest progress is stored only in the visitor's local browser, and Restart clears it. MongoDB would add needless cost and complexity here; consider a server API plus MongoDB only for a real requirement such as authenticated portfolio editing, visitor comments or persistent recruiter enquiries. Do not expose database connection strings in Vite client variables.

## Deployment
**Vercel / Netlify:** import your GitHub repository; choose Vite, build command `npm run build`, output directory `dist`. 
**GitHub Pages:** build the site and publish the `dist` folder using a GitHub Pages deployment workflow. Relative asset paths support subdirectory deployment. Do not upload `node_modules`, secrets, or local files.

## Project sources
- [VoteSecure](https://github.com/Kaushalkaurav/votesecure) — README describes an academic prototype and documented security/deployment limitations.
- [Talent Bridge](https://github.com/Kaushalkaurav/talentbridge-recruitment-platform) — README documents a development recruitment platform.
- [Royal Chai](https://github.com/Kaushalkaurav/royal-chai) — README describes a coming-soon landing page.

Project details should be reviewed by Kaushal before broad public promotion. No fake demo URLs, outcomes, metrics or credentials are included.
