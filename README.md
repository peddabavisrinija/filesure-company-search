# FileSure - Company Search



A responsive company search application that helps users identify Indian companies using registered names, previous names, and Corporate Identification Numbers (CIN).



**Live Demo:** https://filesure-company-search-ebon.vercel.app/



**GitHub:** https://github.com/peddabavisrinija/filesure-company-search



## Features



- Search by registered company name.

- Search by previous company name.

- Search using CIN / company number.

- Typo-tolerant fuzzy search.

- Filter companies by state and status.

- Paginated results with 10 companies per page.

- View detailed company information.

- Helpful no-results feedback.

- Responsive user interface.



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



The application uses 600 fictional Indian company records stored in `public/companies.csv`.



Each record contains company number, registered name, previous name, state, incorporation date, company status, and paid-up capital.



## How It Works



1. The application loads the CSV dataset.

2. PapaParse converts records into JavaScript objects.

3. Fuse.js indexes company numbers, registered names, previous names, and state.

4. Search queries are matched using fuzzy search.

5. State and status filters narrow down the results.

6. Results are displayed in pages of 10 companies.

7. Selecting a company displays its detailed information.



## Search Design Decisions



- Fuzzy search supports minor spelling mistakes.

- Previous names allow users to find companies using former identities.

- CIN search supports direct company identification.

- State and status filters make results easier to narrow down.

- Pagination keeps large result sets manageable.

- Company details help distinguish companies with similar names.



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



### Production Build



```bash

npm run build

```



## Project Structure



- `public/companies.csv` - Company dataset

- `src/App.jsx` - Main application

- `src/App.css` - Application styling

- `src/main.jsx` - React entry point

- `src/index.css` - Global styles



## Deployment



The application is deployed on Vercel and connected to GitHub for automatic deployments.



**Live Application:** https://filesure-company-search-ebon.vercel.app/



## Future Improvements



- Add sorting options.

- Improve search ranking.

- Add export functionality.

- Optimize search for larger datasets.



---



Built as part of the FileSure company search assignment.



