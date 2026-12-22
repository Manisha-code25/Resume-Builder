# Folio — Resume Builder

[Live application](https://manisha-code25.github.io/Resume-Builder/) · [Source repository](https://github.com/Manisha-code25/Resume-Builder)


A responsive React capstone application with four template designs, guided details entry, browser draft storage, profile photo upload, preview and styled PDF download.

## Requirements and setup

Use Node.js 24 LTS (24.15 or newer), npm, and a modern browser.

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal. The project-level `.npmrc` uses the public npm registry to avoid relying on a corporate registry.

## Validate and build

```sh
npm test
npm run build
npm run preview
```

Browser integration check (run the dev server in a separate terminal):

```sh
npx playwright install chromium
npx playwright test
```

## Features and architecture

- React Router: Home, Details, Preview and About routes.
- Material UI: accessible input fields, navigation buttons and notifications.
- React Hook Form: required personal details, email checks and validated step navigation.
- Four styles: Modern, Classic, Editorial and Minimal.
- Optional JPG/PNG profile photo, with a 2 MB upload limit.
- Work experience, education, summary and skills fields.
- Draft and template persist locally across reloads.
- html2canvas and jsPDF preserve the selected template, photo and layout in a downloadable PDF. Long content continues on additional PDF pages.
- Responsive desktop and phone layouts.
- Vitest and React Testing Library component tests, plus Playwright browser test.

Application bootstrap: `src/main.jsx`; shared route state: `src/App.jsx`; route pages: `src/pages/`; reusable resume and modal: `src/components/`; template and field data: `src/data/`; storage and PDF helpers: `src/utils/`; styles: `src/style.css`; component tests: `src/App.test.jsx`; browser flow: `e2e/resume.spec.js`.

`PROJECT_SUMMARY.md` contains the project report. `RUBRIC_CHECKLIST.md` maps each criterion to evidence and lists pending external deliverables.

## Deployment

GitHub Pages hosts the built application from the `gh-pages` branch. The Vite base is `/Resume-Builder/`, and React Router uses hash routes so direct refreshes work on static hosting. See `DEPLOYMENT.md` for links and publication details. Run `npm run build` and publish the contents of `dist` to `gh-pages` after application changes.

## Privacy and limitations

Drafts are stored on this device in localStorage. Clear browser site data to remove them. There is no server or account system. The current form captures one work experience and one education entry; multiline descriptions can contain additional details. PDF pages preserve appearance as images, so text in exported PDFs is not selectable. Extremely long content can split across page boundaries.

## Course handoff

See `SUBMISSION.md` for the evidence checklist and `PRESENTATION.md` for a demonstration outline. Replace example data before recording. Repository and GitHub Pages hosting are published. The recorded presentation link and course portal submission remain pending.
