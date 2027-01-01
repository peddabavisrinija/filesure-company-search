# FileSure - Company Search

FileSure is a company search application that helps users find information about Indian companies using their registered names previous names and company identification numbers.

**Live Demo:** https://filesure-company-search-ebon.vercel.app/

**GitHub:** https://github.com/peddabavisrinija/filesure-company-search

## Features

- Search companies by registered name previous name and CIN.
- Fuzzy search to handle small spelling mistakes.
- Search using state information.
- Filter companies by state and company status.
- Display company information in individual result cards.
- View detailed company information in a popup.
- Pagination with 10 companies per page.
- Responsive design for desktop and mobile devices.
- Loading and error messages.
- Helpful message when no matching companies are found.

## Tech Stack

- React
- JavaScript
- Vite
- Fuse.js
- PapaParse
- Lucide React
- CSS
- Vercel

## Dataset

The application uses a CSV dataset containing 600 fictional Indian company records stored in `public/companies.csv`.

The dataset includes:

- Company Number
- Registered Name
- Previous Name
- State
- Incorporation Date
- Company Status
- Paid-up Capital

## How Search Works

Fuse.js is used to perform fuzzy searches across multiple company fields.

The search configuration gives different weights to each field:

- Company Number: 1.0
- Registered Name: 0.9
- Previous Name: 0.85
- State: 0.2

The search threshold is set to 0.4 to balance matching accuracy and flexibility.

## Project Structure

- `public/companies.csv` - Company dataset
- `src/App.jsx` - Main application and search functionality
- `src/App.css` - Application styling
- `src/index.css` - Global styling
- `src/main.jsx` - React entry point
- `index.html` - Application HTML entry point

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/peddabavisrinija/filesure-company-search.git
cd filesure-company-search
npm install
npm run dev
```

Open the local URL displayed in the terminal.

### Production Build

```bash
npm run build
```

## Deployment

The application is deployed using Vercel and connected to GitHub.

**Live Application:** https://filesure-company-search-ebon.vercel.app/

## Limitations and Future Improvements

- Fuzzy search may return loosely related results for some queries.
- Shortening the search results to more relevant matches can improve accuracy.
- Normalizing company name variations such as Pvt and Private can improve matching.
- Automated search tests can help verify different search cases.
- Server-side search can be considered for larger datasets.