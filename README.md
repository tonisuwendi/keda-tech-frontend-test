# KeDA Tech Frontend Engineer Test

Technical test submission for the **Frontend Engineer** position at **KeDA Tech Software House**.

This repository contains two parts:

- **Test 1** — JavaScript problem-solving exercises with unit tests.
- **Test 2** — A responsive ERP/SaaS landing page built with React.

---

## Repository Structure

```text
.
├── test-1/
│   ├── src/
│   ├── tests/
│   ├── package.json
│   └── package-lock.json
│
├── test-2/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── package-lock.json
└── README.md
```

---

# Test 1 — JavaScript Problem Solving

Test 1 contains three JavaScript exercises:

1. Sort an array from largest to smallest without using JavaScript's built-in sorting function.
2. Find the maximum sum of consecutive values for a given subarray length.
3. Calculate the sum of all even numbers inside a nested object.

The solutions are separated into reusable functions and covered by unit tests.

## Approach

### 1. Descending Sort

Implemented using a manual comparison-and-swap approach without `Array.prototype.sort()`.

The function returns a new sorted array instead of mutating the original input.

### 2. Maximum Subarray Sum

Implemented using the **sliding window** technique.

Instead of recalculating every subarray from scratch, the current sum is updated by removing the value that leaves the window and adding the new value that enters it.

This keeps the solution efficient for larger arrays.

### 3. Sum Even Numbers in Nested Object

Implemented using **recursion**.

When the function encounters another nested object, it calls itself to inspect deeper levels until all values have been processed.

---

## Technologies — Test 1

### JavaScript

Used because the exercises focus on JavaScript fundamentals, data processing, and problem-solving.

### Node.js

Provides the runtime environment required to execute the JavaScript exercises and unit tests locally.

### Vitest

Used for unit testing because it provides a lightweight and fast testing experience with a simple API for JavaScript projects.

The tests include the provided examples as well as additional edge cases.

---

## Running Test 1

Move into the Test 1 directory:

```bash
cd test-1
```

Install dependencies:

```bash
npm install
```

Run the unit tests:

```bash
npm test
```

---

# Test 2 — KeDA ERP Landing Page

Test 2 is a responsive landing page for an ERP/SaaS product designed to help business owners manage inventory, monitor profits, and understand business performance.

The implementation follows the visual direction provided in the assignment while refining the layout into a more modern SaaS-style interface.

## Features

- Navigation
- Hero section
- Business feature overview
- Pricing plans
  - Basic
  - Business
  - Entrepreneur
- Contact section
- Contact form validation
- Login modal
- Login form validation
- Password visibility toggle
- Form submission feedback
- Responsive desktop, tablet, and mobile layouts

---

## Technologies — Test 2

### React

React is used as the main frontend library as required by the assignment.

The interface is separated into reusable components such as navigation, hero, feature cards, pricing, form fields, buttons, contact section, login modal, and footer.

This makes the code easier to maintain and extend.

### TypeScript

TypeScript is used to provide static typing for component props, form values, utility functions, and application data.

It helps catch potential errors during development and improves code readability and maintainability.

### Vite

Vite is used as the development and build tool.

It provides a fast development server, a simple React setup, and an optimized production build process.

### SCSS / Sass

Sass is used with the **SCSS syntax** for styling.

SCSS was chosen because it keeps standard CSS syntax while providing useful features such as:

- nesting
- variables
- modular stylesheet organization

The styles are organized to keep global tokens and reusable rules separate from component-specific styling.

### React Hook Form

React Hook Form is used to manage the Contact and Login forms.

It keeps form state handling lightweight and provides a simple way to connect form fields with validation.

### Zod

Zod is used to define validation schemas for form data.

Validation rules are separated from the UI, while TypeScript types can be inferred directly from the schema.

### @hookform/resolvers

Used to integrate Zod validation schemas with React Hook Form.

### Heroicons

Heroicons provides consistent SVG icons for UI elements such as form fields, contact information, feature cards, and actions.

Using an icon library keeps the visual style consistent without manually maintaining individual SVG assets.

### Sonner

Sonner is used to display lightweight toast notifications after form submissions.

Field-level validation errors remain inline, while submission-level feedback is shown through toast notifications.

### ESLint

ESLint is used to help maintain code quality and identify common issues during development.

---

## Design Approach

The design provided in the assignment is used as the **primary visual direction**, including:

- a clean white background
- blue as the primary color
- a simple SaaS/ERP visual style
- a clear navigation structure
- landing-page sections for About, Pricing, and Contact

**Google Stitch** was used as a design exploration tool to refine spacing, card layouts, pricing presentation, and overall visual hierarchy while keeping the final implementation within the original design theme.

Illustration assets follow the resource direction provided in the assignment.

---

## Application Structure

A simplified structure:

```text
test-2/
├── public/
│
├── src/
│   ├── components/
│   ├── data/
│   ├── styles/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
│
├── package.json
└── vite.config.ts
```

---

## Running Test 2

Move into the Test 2 directory:

```bash
cd test-2
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The terminal will display the local development URL generated by Vite.

---

## Production Build

To verify that the project can be built successfully:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Notes

- The Login and Contact features are frontend-only demonstrations.
- No backend integration is implemented because it is outside the scope of the assignment.
- Pricing values are used for presentation purposes.
- The layout is responsive and designed to remain usable across desktop, tablet, and mobile screen sizes.

---

## Author

**Toni Suwendi**  
Frontend Engineer Candidate
