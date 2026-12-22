# Resume Builder demonstration

Hello, I’m Manisha Kumari. This is Folio, my Resume Builder capstone, created with React. It guides a user from choosing a resume template to downloading a PDF.

On the home page, I offer four styles: Modern, Classic, Editorial and Minimal. Each card previews its design. I’ll select Editorial to begin.

The details page has four steps: personal information, work experience, education and key skills. Material UI provides the fields and buttons, while React Hook Form handles validation. I’ll demonstrate an empty submission and an invalid email, then correct them. An optional profile photo accepts JPEG and PNG images up to 2 MB.

Next, I’ll enter experience and education. The Back and Next buttons preserve entered values. Draft information and the selected template are stored in this browser using localStorage, so reloading can restore the draft.

After adding skills, I can preview the chosen template with my own details. I can return to edit or choose a file name and download. html2canvas captures the styled resume, and jsPDF creates the PDF. The exported document preserves the template and photo; its content is rasterized, so the text is not selectable.

React Router connects the Home, Details, Preview and About pages. The application uses local state and browser storage because the project does not require a backend. I also provide mobile layouts.

For validation, I use React Testing Library and Vitest to check templates, required fields, email validation, draft storage and rendered resume content. The Playwright browser test follows the complete form, checks a PDF download, verifies draft restoration and checks mobile overflow. I also run the production build.

Future improvements could include multiple experience entries, selectable PDF text, cloud drafts and more template customization. This project helped me practice component design, forms, routing, persistence, responsive layouts and browser testing. Thank you.
