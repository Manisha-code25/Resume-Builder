# Project summary — Folio Resume Builder

**Project:** Resume Builder, Module 2 Frontend Engineering capstone  
**Author:** Manisha Kumari  
**Application:** Folio Resume Studio  
**Submission mode:** Individual project

## Problem and objective

Creating a consistent resume manually requires repeated layout and formatting work. Folio provides a guided interface that turns personal information, work experience, education and skills into a styled PDF. The objective is to apply React fundamentals through reusable components, routing, form validation, responsive design, browser persistence and automated testing.

## Scope and user flow

The home page shows four predefined templates with sample content: Modern, Classic, Editorial and Minimal. Selecting a template opens the details page. Users enter personal details and optionally upload a JPEG or PNG photo, then continue through work experience, education and skills. Back and Next controls preserve entered values. Required fields and email format are validated before proceeding.

The preview page renders the selected design with the entered information. Users can return to the skills step, choose a filename and download the PDF. An accessible success modal confirms PDF generation and that the browser download has started. The About page explains the application and local storage behavior.

## Technology and architecture

React supplies component rendering and shared draft state. React Router defines four page routes. Material UI supplies form controls and the modal. React Hook Form manages validation. html2canvas captures the selected resume and jsPDF creates A4 PDF pages. localStorage retains the draft and chosen template on the device; sessionStorage remembers editor navigation.

Code is divided into route pages, reusable components, data definitions and browser/PDF utilities. The resume component is shared by the template gallery and preview, keeping the displayed design consistent with PDF capture. A backend and Redux are unnecessary for the current single-device scope.

## Validation and reliability

Required name, email and skills fields and email format checks provide immediate feedback. Uploaded photos must be JPEG/PNG and no larger than 2 MB. Empty or malformed stored drafts fall back to an empty form. PDF generation disables repeat clicks while busy and reports failures. Automated component tests cover the template gallery, input errors, draft persistence, resume content and About page. A browser test exercises the complete entry flow, template-specific preview, download, reload persistence and mobile overflow. Production build and validation evidence accompany this package.

## Responsive design and user experience

The gallery adapts from four columns to two and then one. The editor sidebar and preview controls stack vertically on small screens. Clear section numbering, descriptive field labels, visible errors and saved drafts reduce repeated work. A restrained green and cream palette and four distinct resume treatments make the output readable and professional.

## Challenges and solutions

Installation originally relied on an unavailable corporate npm registry. A project-level public registry configuration and lockfile make installation reproducible. PDF export originally omitted the selected design; capturing the shared preview component now preserves styling and the photo. The initial single-file app was split into modules to make responsibilities clear and improve maintainability.

## Limitations and future work

One work experience and one education record are supported; descriptions accept multiline text. PDFs preserve appearance as images, so text is not selectable and long content can split across pages. Drafts are local to the browser. Future work could add repeatable records, selectable-text PDF layouts, better page-break control, template color customization and optional cloud synchronization.

## Deliverables and submission status

Included: source code, dependency lockfile, tests, production build, README, hosting rewrite configuration, screenshots, sample PDF, presentation outline and rubric checklist. Repository: https://github.com/Manisha-code25/Resume-Builder

Deployment: https://manisha-code25.github.io/Resume-Builder/

The recorded video URL remains pending. Nothing has been submitted to AlmaBetter.
