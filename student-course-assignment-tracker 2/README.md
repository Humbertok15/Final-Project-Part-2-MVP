# Student Course & Assignment Tracker

A responsive React Single Page Application (SPA) that helps college and university students organize courses, assignments, due dates, and academic progress in one place.

## MVP features

- Demo student login and protected application pages.
- Dashboard with course counts, pending assignments, completion rate, and upcoming deadlines.
- Course management: add and delete courses, view course details.
- Assignment management: add assignments, set due dates and priority, edit notes, mark complete/incomplete, and delete.
- Textbook finder powered by the Open Library Search API.
- Student profile and progress summary.
- Responsive desktop, tablet, and mobile layouts.
- Client-side routes and a 404 page.
- Local persistence using browser `localStorage`.

  <img width="4032" height="1298" alt="image" src="https://github.com/user-attachments/assets/e85b8625-a91d-4019-b151-42c474089633" />


## Technologies

- React and Vite
- React Router
- React Context API and React hooks (`useState`, `useEffect`, `useContext`)
- Lucide React icons
- Open Library API
- CSS media queries
- Vitest, jsdom, and React Testing Library
- Vercel-ready SPA rewrite configuration

## Routes

| Route | Purpose |
|---|---|
| `/login` | Demo login |
| `/dashboard` | Academic overview and textbook search |
| `/courses` | List, add, and delete courses |
| `/courses/:id` | Course details, assignments, and textbook search |
| `/assignments/:id` | Assignment details, notes, status, and deletion |
| `/profile` | Student information and progress |
| `*` | Not Found page |

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Git

## Setup and installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   cd student-course-assignment-tracker
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Demo login

The login is intentionally a front-end demonstration, not production authentication. Enter any valid email address and a password of at least four characters. The default form is prefilled for convenience.

Course, assignment, and demo user data are stored in the browser's local storage. Clearing site data resets the app to its starter data. This MVP does not include a server, database, real account registration, or secure password handling.

## API documentation

**Open Library Search API**

- Base URL: `https://openlibrary.org`
- Search endpoint: `GET https://openlibrary.org/search.json?q={query}&limit=8`
- Authentication: None
- Data used: book title, author names, first publication year, cover ID, and book record key.
- Cover images: `https://covers.openlibrary.org/b/id/{coverId}-M.jpg`
- Documentation: https://openlibrary.org/developers/api

Search requests are made from `src/services/openLibrary.js`. The UI displays loading, empty, and error states.

## Testing

Run the test suite once:

```bash
npm run test:run
```

Run Vitest in watch mode:

```bash
npm test
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment to Vercel

1. Push this project to a public GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the framework preset as **Vite**.
5. Use `npm run build` as the build command and `dist` as the output directory.
6. Deploy.
7. Open the deployed URL and verify every route, API search, and responsive layout.

`vercel.json` includes a rewrite so client-side React Router routes load correctly after refresh.

**Live deployment URL:** Add your Vercel URL after deployment.

## Screenshots

Add screenshots of the running application to a `screenshots/` folder and embed them here before final submission. Suggested screenshots:

- `screenshots/dashboard.png`
- `screenshots/courses.png`
- `screenshots/course-details.png`
- `screenshots/mobile.png`

Example Markdown:

```md
![Dashboard](screenshots/dashboard.png)
```

## Known limitations

- Authentication is simulated in the browser and is not secure production authentication.
- Data is stored locally in the current browser; it does not sync between devices.
- There is no backend database or multi-user account service.
- Open Library availability and results depend on the external API and internet connection.
- Assignment dates are displayed in ISO date format in this MVP.

## Future enhancements

- Add a backend and persistent database.
- Implement secure authentication and authorization.
- Add instructor/admin roles.
- Add deadline notifications and a calendar view.
- Add priority filters, search, and study goals.
- Add analytics and richer progress charts.
- Add assignment submissions and file uploads.

## Project structure

```text
src/
  components/   Reusable layout, navigation, cards, and book search
  contexts/     Authentication and course/assignment global state
  pages/        Login, dashboard, courses, details, profile, and 404
  services/     Open Library API client
  test/         Vitest and React Testing Library tests
  App.jsx
  main.jsx
  index.css
```

## License

Created as an educational MVP project.
