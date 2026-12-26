
# Mini Lead Follow-Up Tracker

A simple lead management web application built for the Truevalue Developer Intern Test. It helps a salesperson add and manage leads, search and filter records, and identify overdue follow-ups.

## 🚀 Live Demo

**Live Application:** [Mini Lead Follow-Up Tracker](https://mini-lead-followup-tracker.vercel.app/)

Try the application here: https://mini-lead-followup-tracker.vercel.app/

## Features

- **Add Leads:** Capture a lead's name, email, phone number, status, optional follow-up date, and notes.
- **Edit Leads:** Update existing lead information.
- **Delete Leads:** Remove leads when they are no longer needed.
- **Search Leads:** Search by name, email, or phone number.
- **Filter Leads:** Filter leads by status.
- **Overdue Follow-Ups:** Highlight overdue leads based on the local date.
- **Dashboard:** View total leads, new leads, won leads, and overdue follow-ups.
- **Persistent Storage:** Save leads in browser LocalStorage so data remains available after refreshing the page.

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- Lucide React
- Browser LocalStorage

## Prerequisites

Make sure you have installed:

- Node.js
- npm

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/MdShahil13/mini-lead-follow-up-tracker.git
   ```

2. Open the project folder:

   ```bash
   cd mini-lead-follow-up-tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal (usually `http://localhost:5173`).

## Production Build

To create a production build, run:

```bash
npm run build
```

## How Overdue Follow-Ups Work

A lead is considered overdue when:

- Its follow-up date is before today's local date.
- Its status is New or Contacted (or another active status).
- It is not marked as Won or Lost.

Leads without a follow-up date are not considered overdue.

## Demo Scenario

1. Add a lead with yesterday's date as the follow-up date.
2. Confirm that the lead is highlighted as overdue.
3. Refresh the page and verify that the lead is still available.
4. Change the lead's status to Won.
5. Confirm that the overdue warning disappears.
6. Refresh again to verify that the updated status is saved.

## Known Limitations

- Data is stored in the browser's LocalStorage.
- Leads are not synchronized between different browsers or devices.
- Clearing browser storage may remove saved lead data.
- The application does not currently include user authentication or a backend database.

## Author

Developed as part of the Truevalue Developer Intern Test.
