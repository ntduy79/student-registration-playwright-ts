# Student Registration Form - Playwright + TypeScript

Automation project for the Student Registration Form on:

`https://demoqa.com/automation-practice-form`

## Coverage

### Happy path
- Submit a registration with required and optional information.
- Gender radio-button mutual exclusion.
- Multiple hobbies and unchecking a hobby.
- Add/remove Subjects.
- State/City dependency and State change behavior.
- Valid email and 10-digit mobile format.
- Current Address and Date of Birth input.
- PNG picture upload.

### Negative / validation
- Empty form submission.
- Missing First Name, Last Name, Gender and Mobile.
- Invalid email formats and optional empty email.
- Mobile values with too few digits, alphabetic characters or special characters.
- Mobile maximum length.
- City disabled before State selection.

## Requirements

- Node.js 20 or later recommended.
- npm.

## Setup

```bash
npm install
npx playwright install chromium
```

## Run

```bash
# Run all tests
npm test

# Run with visible browser
npm run test:headed

# Open Playwright UI mode
npm run test:ui

# Debug tests
npm run test:debug

# Open HTML report after a run
npm run report
```

## Project structure

```text
.
├── pages/
│   └── StudentRegistrationPage.ts
├── tests/
│   ├── fixtures.ts
│   ├── test-data.ts
│   ├── student-registration-happy.spec.ts
│   └── student-registration-negative.spec.ts
├── test-data/
│   └── sample.png
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Implementation notes / assumptions

1. Locators use the IDs from the supplied DOM. React Select options are located by their accessible option/text labels.
2. The supplied form has `novalidate`. Tests inspect each control's HTML validity using `checkValidity()` and verify that an invalid form does not open the submission result modal. They do not assume native browser validation bubbles will appear.
3. Email is optional in the supplied DOM and has a pattern constraint.
4. Mobile is required and has `pattern="\\d*"`, `minlength="10"` and `maxlength="10"`.
5. The DOM does not specify an `accept` attribute or max upload size. The suite tests a valid PNG upload only; it does not invent unsupported-file or file-size rejection rules.
6. Date of Birth has no required attribute or visible age rule in the supplied DOM. The suite tests entering a date, not age restrictions.
7. State/City option lists may change on the website. If the site data changes, update the test data and expected options.
8. This is a UI functional suite, not a load test or security penetration test. Use a dedicated approved environment and tools for those activities.
