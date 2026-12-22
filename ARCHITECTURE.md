# Folio architecture — presentation guide

Folio is a React single-page application hosted on GitHub Pages. All resume data entry, preview and PDF generation happen in the browser. No login, backend, database or external data API is required.

```mermaid
flowchart TD
    User[User in browser] --> Router[React Router: HashRouter]
    Router --> Home[Home: choose one of four templates]
    Router --> Editor[Details: four form steps]
    Router --> Preview[Preview and download]
    Router --> About[About]
    App[App: shared useState draft and template] <--> Editor
    Home --> App
    App --> Preview
    App <--> Storage[localStorage: draft and template]
    Editor <--> Session[sessionStorage: editor navigation]
    Editor --> Validation[React Hook Form and validation helpers]
    Home --> Resume[Reusable Resume component]
    Preview --> Resume
    Preview --> Export[html2canvas captures resume]
    Export --> PDF[jsPDF creates A4 PDF]
    PDF --> Download[Browser download]
    Download --> Modal[Success dialog: download started]
```

## Explain this diagram aloud

“React Router selects the page. App owns the shared draft and selected template. The editor validates the user’s information before saving it. Browser storage restores the draft after reload. Preview combines that data with the reusable Resume component. PDF generation captures the rendered resume and creates a downloadable document entirely in the browser.”

```mermaid
sequenceDiagram
    actor User
    participant Home
    participant Editor
    participant App as App state
    participant Storage as Browser storage
    participant Preview
    participant PDF as PDF utility
    User->>Home: Choose template
    Home->>App: Update selected template
    User->>Editor: Enter details and choose dates
    Editor->>Editor: Validate current step
    Editor->>App: Save valid draft
    App->>Storage: Persist draft
    User->>Editor: Request preview
    Editor->>App: Save final values before navigation
    App->>Preview: Supply draft and selected template
    User->>Preview: Choose filename and download
    Preview->>PDF: Capture Resume component and create PDF
    PDF-->>User: Start browser download
    Preview-->>User: Show success modal
```

## Code map

| Location | Responsibility |
|---|---|
| src/main.jsx | React root, Material UI theme and HashRouter |
| src/App.jsx | Shared state, route definitions and template selection |
| src/pages/ | Home, Editor, Preview and About |
| src/components/Resume.jsx | Shared template rendering |
| src/components/DateRangeFields.jsx | Month controls, chronology checks and Present formatting |
| src/components/SuccessDialog.jsx | Accessible download confirmation |
| src/data/ | Template examples, section definitions and labels |
| src/utils/validation.js | Required values, phone checks and length limits |
| src/utils/storage.js | Safe reading of stored draft data |
| src/utils/exportPdf.js | Layout capture, A4 pagination and PDF saving |

## Design choices and limits

- useState is sufficient for this small, shallow component tree; Redux is optional in the brief.
- HashRouter and Vite’s /Resume-Builder/ base support GitHub Pages static hosting.
- The PDF preserves visual appearance as images; its text is not selectable.
- The current scope supports one work record and one education record.
- Local drafts belong to one browser/device. Clearing site data removes them.
- A successful generation confirms download initiation, not that the user ultimately saved the file.
