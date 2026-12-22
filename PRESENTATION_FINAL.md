# Final presentation script — Folio Resume Builder

**Presenter:** Manisha Kumari  
**Live app:** https://manisha-code25.github.io/Resume-Builder/  
**Repository:** https://github.com/Manisha-code25/Resume-Builder  
**Duration:** About 15 minutes including the indicated demonstrations. Practise the transitions and adjust pauses to the section timings.

Read the spoken paragraphs. Bracketed instructions are screen actions, not spoken text. Use fictional contact details during the demonstration.

## 1. Introduction — 1.5 minutes

[Open the live home page.]

Hello everyone. My name is Manisha Kumari, and today I’m presenting Folio, my Resume Builder capstone project.

Folio is a single-page React application that helps students, graduates and working professionals create a resume without manually arranging a document. The user chooses a template, enters their details, previews the result and downloads a PDF.

I built the frontend using React, React Router, Material UI and React Hook Form. For PDF export, I use html2canvas and jsPDF. The application runs entirely in the browser and is deployed on GitHub Pages.

The project has four pages: Home, Details, Preview and About. There is no login requirement or backend in the problem statement, so users can begin directly.

[Point out Modern, Classic, Editorial and Minimal.]

These four options are different visual designs. A user can enter experience from any professional domain. I’ll now demonstrate the application and explain how the components work together.

## 2. Problem Understanding — 2 minutes

[Select a template and open Personal Info.]

The main problem is converting a user’s career information into a consistent, readable resume. When users work directly in a document editor, they must handle headings, spacing and layout themselves. Updating one section can affect the rest of the document.

My approach separates information entry from presentation. The user supplies their details, while the selected template controls the layout.

I divided the details page into personal information, work experience, education and key skills. This keeps each screen focused and helps users understand what to do next.

Validation is part of that experience. Required fields cannot contain only spaces. Email addresses must have a valid format, and phone numbers must contain between seven and fifteen digits if supplied. Optional fields can remain empty.

[Click Next with required fields empty. Enter an invalid email or an overly long phone number, show the errors, then correct them.]

The application explains errors beside the relevant field and prevents progression until the current step is valid. Users can move back to revise information. Browser draft storage also reduces repeated work if they reload after saving a step.

## 3. Frontend Architecture — 2 minutes

[Open ARCHITECTURE.md in a Mermaid-capable Markdown preview or show its GitHub rendering.]

This diagram shows the architecture. React Router connects the four pages, while App holds the shared resume draft and selected template using useState.

The editor manages form values and validation through React Hook Form. When the user changes steps, valid data is saved into shared state and localStorage. The selected template is stored too. sessionStorage remembers editor navigation within the current session.

The Resume component is reused in the gallery and preview. This gives the application one place to define how a resume looks. The date controls and success dialog are separate reusable components, while field labels and sample template data are defined in data files.

Storage handling, validation and PDF generation are separated into utilities. This makes the code easier to understand and change without mixing every responsibility into a page.

For deployment, I use HashRouter because GitHub Pages is static hosting. Routes such as hash slash edit work without a backend route handler.

The data flow is user input, validation, shared state, browser persistence and rendered preview. This application does not fetch resume information from an API because the user provides the data.

## 4. Core Features — 2 minutes

[Return to the app. Use fictional details, such as Alex Morgan and alex@example.com.]

The first feature is template selection. Clicking a template records the choice and opens the details editor. The same resume data can be presented in different styles.

The second feature is validated information entry. I collect names, contact details, summary, experience, education and skills. Phone and text length checks prevent unsuitable input, and whitespace-only required fields are rejected.

[Move to Work Experience and enter a job title and organization.]

The third feature is structured dates. Employment and education use separate start and end month controls. The end cannot come before the start. Current employment or study can be marked with a checkbox, which displays Present in the resume.

[Demonstrate a reversed range, then select current employment. Complete Education with a valid range.]

The fourth feature is preview and PDF download. The final page displays the selected template and accepts a filename. Users can return to edit before exporting.

A fifth feature is optional photo upload. JPEG and PNG files are accepted up to two megabytes. The application also checks whether the image can be opened before using it.

## 5. Deep Dive: Preview and PDF Download — 2 minutes

[Enter skills, open Preview, and point to the formatted dates.]

I’ll explain the preview and download flow in more detail. Before navigation, the editor saves the latest values into shared state. This ensures that Preview receives the completed draft. An empty draft is redirected to the editor.

The preview combines the selected design with the user’s information through the reusable Resume component. Month values are formatted into readable ranges, such as June 2024 to Present.

When the user downloads, I validate the filename and set a busy state to prevent repeated clicks. The PDF utility waits for fonts, captures the rendered resume using html2canvas, and uses jsPDF to place the image onto A4 pages. Extra pages are added for longer content.

[Choose a filename, download the PDF, show the success modal and open the downloaded file.]

The modal confirms that generation succeeded and the browser download started. If generation fails, an error notification is shown and the button becomes available again.

This export preserves the template appearance and photo. One limitation is that text is captured as an image, so it is not selectable. Very long content can also split across page boundaries. These are areas I would improve in a future version.

## 6. Data Handling and State Management — 2 minutes

[Return to the app and reload Preview. Use Back to details to show preserved skills.]

The shared state consists mainly of the selected template and a resume object. I use useState in App because the application has a small number of pages and a shallow component structure. Redux is optional in the project brief, and this scope does not require it.

The form owns its working values. On successful step navigation, the application updates the shared draft and localStorage. On startup, the storage helper reads the saved draft. If its JSON is malformed or its structure is unexpected, the helper safely falls back to an empty draft.

The selected template is restored as well. sessionStorage supports editor navigation so returning from Preview can show the skills step.

No data-fetching API or database is involved. Photo reading and PDF generation are the main asynchronous operations. I show appropriate feedback for invalid images and failed exports.

This design keeps the application deployable as static files. Its limitation is that drafts are tied to the browser and device. Clearing site data removes them, and another device will not automatically receive them. Cloud synchronization would require a separate backend and account design.

## 7. UI/UX and Responsiveness — 1.5 minutes

[Resize to a phone viewport; show Home, Editor and Preview.]

The interface uses a consistent green and cream palette, clear labels and numbered steps. The home page shows template examples so users can see the design before selecting it.

On smaller screens, the gallery changes from four columns to two and then one. Editor and preview sections stack vertically. CSS controls these layouts, and Material UI supplies the fields, buttons and dialog.

Errors appear beside fields, and optional information remains optional. The application prevents users from skipping ahead through unvisited steps. Back navigation and draft restoration make corrections easier.

The preview provides a review stage before downloading, and the success dialog gives explicit feedback afterward. I also checked mobile horizontal overflow in the browser tests.

These choices support a clear workflow. They are useful accessibility measures, although I would still perform a broader keyboard and screen-reader audit before treating the application as fully accessibility-tested.

## 8. Challenges, Optimization and Improvements — 2 minutes

[Show the repository structure and test reports, then return to the live app.]

One challenge was maintaining consistent output between the selected template and the exported document. Reusing the Resume component and capturing the preview preserves the appearance.

Another challenge was form reliability. Testing exposed missing phone and date checks, whitespace-only input, and navigation timing issues. I added structured date controls, field validation, safer step navigation and an explicit save-before-preview sequence.

The code is divided into pages, components, data and utilities. That separation makes changes easier to review and limits how much code needs to be understood at once.

For verification, nine component tests pass. Five browser scenarios cover the four templates and route recovery. They exercise invalid input, ordered dates, current employment, preview, filename validation, actual PDF downloads, the success dialog, reload persistence and About navigation. The same browser suite passed against the deployed GitHub Pages site. The production build also passes.

I have kept performance choices proportionate to the application. Templates are local, and PDF processing happens on demand. I have not claimed measured rendering improvements or added unnecessary memoization.

Future work could include multiple experience and education records, selectable PDF text, better page-break control and optional cloud drafts. Building Folio helped me strengthen my understanding of React state, forms, routing, responsive design and testing.

Thank you for watching my presentation.

## Follow-up preparation

- **Why no Redux?** Shared useState is sufficient for a small application with shallow data flow. Context or Redux could help if the state and component tree become substantially more complex.
- **How does React update the UI?** State updates schedule rendering. React reconciles the returned elements and updates the necessary DOM. I would profile before applying memoization.
- **What about API failures?** This project has no remote data API. Image reading and PDF errors have feedback; a future API would need loading, retry and failure states.
- **How would you scale it?** Keep static assets on a CDN, split optional PDF code if bundle size warrants it, and design authenticated storage separately if cross-device drafts become a requirement.
- **What is the PDF limitation?** Appearance is preserved as images, so text is not selectable and long content may split across pages.
