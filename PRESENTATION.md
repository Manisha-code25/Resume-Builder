# Resume Builder demonstration

Hello, I’m Manisha Kumari. This is Folio, my Resume Builder capstone, created with React. It guides a user from choosing a resume template to downloading a PDF.

On the home page, I offer four styles: Modern, Classic, Editorial and Minimal. Each card previews its design. I’ll select Editorial to begin.

The details page has four steps: personal information, work experience, education and key skills. Material UI provides the fields and buttons, while React Hook Form handles validation. I’ll demonstrate an empty submission and an invalid email, then correct them. An optional profile photo accepts JPEG and PNG images up to 2 MB.

Next, I’ll enter experience and education. The Back and Next buttons preserve entered values. Draft information and the selected template are stored in this browser using localStorage, so reloading can restore the draft.

After adding skills, I can preview the chosen template with my own details. I can return to edit or choose a file name and download. html2canvas captures the styled resume, and jsPDF creates the PDF. The exported document preserves the template and photo; its content is rasterized, so the text is not selectable.

React Router connects the Home, Details, Preview and About pages. The application uses local state and browser storage because the project does not require a backend. I also provide mobile layouts.

For validation, I use React Testing Library and Vitest to check templates, required fields, email validation, draft storage and rendered resume content. The Playwright browser test follows the complete form, checks a PDF download, verifies draft restoration and checks mobile overflow. I also run the production build.

Future improvements could include multiple experience entries, selectable PDF text, cloud drafts and more template customization. This project helped me practice component design, forms, routing, persistence, responsive layouts and browser testing. Thank you.

# Presentation script aligned to AlmaBetter’s eight sections

## 1. Introduction — 1.5 minutes including demonstration

Hello, my name is Manisha Kumari. Today I’m presenting Folio, my Resume Builder capstone project. This is a single-page React application for students, graduates and working professionals who want to create a consistent resume without manually formatting a document.

The user chooses one of four templates, enters personal information, work experience, education and skills, previews the result and downloads a PDF. My technology stack is React, React Router, Material UI, React Hook Form, html2canvas and jsPDF. I use browser storage for drafts. The application does not require a backend or login.

[Show the home page and four template cards.]

## 2. Problem Understanding — 2 minutes including demonstration

The problem is to turn structured user information into a readable resume. Without a builder, users must manage spacing, headings and layout themselves. They may lose consistency when editing or changing designs.

I translated the requirements into four pages: Home, Details, Preview and About. The details page is divided into four steps to reduce the amount of information shown at once. Required fields and email validation help users correct mistakes before previewing. Optional fields allow people at different stages of their careers to use the application.

I also considered mobile use and interrupted sessions. Responsive layouts support smaller screens, and saved drafts reduce the need to re-enter completed information. Resume contents stay in this browser rather than being sent to a server.

[Show the empty-field and invalid-email errors, then correct the values.]

## 3. Frontend Architecture — 2 minutes including code walkthrough

The application is divided into pages, reusable components, data and utilities. App holds the resume draft and selected template in React state. The route pages receive the data they need. Home handles template selection, Editor handles the form, Preview handles review and download, and About explains the application.

The Resume component is reused for gallery examples and the user’s preview. The success dialog is a separate component. Field definitions and example template data live outside the page components. Browser storage and PDF generation are also separate utilities.

For GitHub Pages, I use hash-based React Router navigation so refreshes of application routes do not require a backend route rewrite. The data flow is user input, form validation, shared state, browser persistence and rendered preview. There is no remote API in this project.

[Show src/pages, src/components, src/data and src/utils.]

## 4. Core Features — 2 minutes including demonstration

The first feature is template selection. Clicking a card records the template and opens the editor. The template changes presentation while the resume data stays reusable.

The second feature is guided form entry. Personal information, experience, education and skills are separate steps. React Hook Form manages field values and validation. Back navigation lets users revise earlier information.

The third feature is draft persistence. When a user changes steps, the application updates shared state and stores the draft locally. The selected template is also preserved.

The fourth feature is preview and PDF export. The preview combines the selected design with the entered information. The user chooses a filename, starts the download and receives a success modal after generation. Optional JPEG or PNG photo upload is limited to 2 MB.

[Demonstrate the complete flow with sample information.]

## 5. Deep Dive: PDF Export — 2 minutes including demonstration

I’ll explain PDF export in more detail. The preview displays the same Resume component used by the application. When the download button is clicked, I set a busy state to prevent repeated requests.

The export utility waits for fonts, captures the resume element using html2canvas at double resolution and inserts that image into an A4 document using jsPDF. If the captured content is taller than a page, additional pages are added. The filename is cleaned before saving.

After generation, the success dialog tells the user the download has started. If generation fails, a notification asks them to try again, and the busy state is cleared. Browsers do not report whether a user ultimately keeps a downloaded file, so the modal describes generation and download initiation accurately.

This approach preserves the template appearance. Its limitation is that PDF text is rasterized and cannot be selected. Long content can also split across page boundaries. Selectable text and better pagination would be future improvements.

[Download and open the sample PDF.]

## 6. Data Handling and State Management — 2 minutes including demonstration

The shared data is small: one selected template and one resume object. I use useState in App because only a few route pages need this information. Redux is optional in the project brief; the current scope does not require a separate global store. Props travel through a shallow component structure.

React Hook Form owns the editor’s working values. Moving between steps saves them to shared state and localStorage. On startup, the storage helper restores a valid draft or returns an empty object if stored data is malformed. sessionStorage remembers navigation within the editor.

No API call is needed because templates are predefined and the user supplies the resume information. Therefore I do not claim API fetching or API retry behavior. The asynchronous work is photo reading and PDF generation. Drafts are device-specific and can be removed by clearing the site’s browser data.

[Reload a saved draft and show the restored values.]

## 7. UI/UX and Responsiveness — 1.5 minutes including demonstration

I designed the interface around clear choices and a short sequence of steps. Template cards show examples before selection. Labels explain what each field expects, and validation messages appear beside the relevant fields. Preview gives users a chance to review before downloading.

CSS media queries change the gallery from four columns to two and then one. The editor and preview stack vertically on narrow screens. Material UI provides buttons, fields and the dialog, with accessible labels and focus behavior.

The visual design uses restrained colors, readable text and consistent spacing. I checked a mobile viewport for horizontal overflow and used a browser test to exercise the main workflow.

[Resize to a phone viewport and demonstrate the stacked layout.]

## 8. Challenges, Optimization and Improvements — 2 minutes including demonstration

One challenge was keeping the displayed template and PDF output consistent. Reusing the Resume component and capturing the preview preserves the selected appearance. Another challenge was organizing responsibilities. Splitting the initial implementation into pages, components and utilities makes each part easier to maintain.

The application uses local processing and predefined templates, so its main flow does not depend on a server. I avoid repeated download clicks with a busy state. These are practical design choices; I have not measured a rendering-performance improvement or added unnecessary memoization.

For validation, the project includes six component tests and a Chromium browser flow covering template selection, form entry, PDF download, the success modal, draft reload and mobile overflow. The production build also passes. These checks support the core behavior, while broader accessibility and cross-browser testing would be valuable future work.

Future improvements include multiple work and education entries, selectable-text PDF generation, better page breaks, theme customization and optional cloud drafts. This project helped me practice React data flow, forms, routing, persistence and automated testing. Thank you for watching.
