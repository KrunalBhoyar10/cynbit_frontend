# Cynbit Technologies — Smart Project Inquiry Frontend

Frontend application for the **Cynbit Technologies** Contact & Smart Project Inquiry page, built with **React 18** and **Tailwind CSS**.

## Features

- **The Blueprint Inquiry Form:** Single-page project inquiry form with client-side validation (required fields, email format, 10-digit numeric-only phone validation, and privacy policy agreement).
- **Backend Integration:** Submits inquiries to `POST /api/inquiries` with loading states, error alert handling, and a confirmation view (`SubmissionSuccess`) shown only when the backend confirms success.
- **Contact & Portals Sidebar:** Displays 24H Response Sync, Global Delivery Hub, direct contact details, and Specialized Portals (BitElevate Program & Join the Team).
- **Responsive Layout:** Adapts across desktop, tablet, and mobile screens, including a 2×2 FAQ grid, CTA banner, and footer.

## Tech Stack

- **React 18** (`react-scripts`)
- **Tailwind CSS 3** (utility-first styling in JSX + minimal base styles in `src/styles/global.css`)

## Project Structure

```text
cynbit-contact/
├── public/
│   ├── index.html
│   └── logo.svg
└── src/
    ├── App.jsx
    ├── index.js
    ├── pages/
    │   └── ContactPage.jsx
    ├── components/
    │   ├── contact/
    │   │   ├── ContactHero.jsx
    │   │   ├── ContactInfo.jsx
    │   │   ├── FAQ.jsx
    │   │   ├── FinalCTA.jsx
    │   │   ├── InquiryForm.jsx
    │   │   ├── SpecializedPortals.jsx
    │   │   └── SubmissionSuccess.jsx
    │   └── layout/
    │       ├── Footer.jsx
    │       └── Navbar.jsx
    └── styles/
        └── global.css
```

## Getting Started

1. **Install dependencies:**
   ```bash
   cd cynbit-contact
   npm install
   ```

2. **Configure environment (optional):**
   By default, the app sends requests to `http://localhost:5001`. To use a different backend URL, create a `.env` file in `cynbit-contact/`:
   ```env
   REACT_APP_API_URL=http://localhost:5001
   ```

3. **Run in development mode:**
   ```bash
   npm start
   ```

4. **Create a production build:**
   ```bash
   npm run build
   ```

## Backend API Contract

`ContactPage.jsx` sends a `POST` request to `${API_BASE_URL}/api/inquiries` with `Content-Type: application/json`:

```json
{
  "service": "Web Development",
  "timeline": "Within 1 Month",
  "project": {
    "projectName": "AI Analytics Portal",
    "projectDescription": "...",
    "requiredFeatures": "..."
  },
  "contact": {
    "fullName": "Alex Rivera",
    "email": "alex@example.com",
    "companyName": "Your Organization",
    "industry": "Fintech",
    "phone": "9876543210",
    "privacyAgreed": true
  }
}
```
