# To-Do App — Frontend

Responsive task management application built with React and Vite. It provides a user-friendly interface for organizing personal and professional tasks and communicates with the Express.js REST API.

## Features

- User registration, login and protected pages
- Dashboard with task statistics, progress and category overview
- Task creation and editing through reusable modals
- Table view with server-side pagination
- Kanban board with drag-and-drop task status updates
- Search by task title with debounced API requests
- Personal and Professional category filters
- Complete, reopen and delete tasks
- Clear all completed tasks with confirmation
- Loading states, error handling and toast notifications
- Responsive layout for desktop and mobile devices

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| Vite | Development server and build tooling |
| React Bootstrap | UI components and responsive layout |
| React Router DOM | Client-side routing and protected pages |
| Axios | REST API communication |
| React Toastify | Feedback and error notifications |
| React Context | Authentication state management |
| Bootstrap Icons | Interface icons |

## Prerequisites

- Node.js (an active LTS version compatible with the project's Vite version)
- npm
- Git
- A running instance of the project's backend API

## Getting Started

### 1. Open the frontend directory

Clone the project repository, then navigate to the frontend directory:

```bash
cd frontend
```

Skip this step if you are already inside the frontend directory.

### 2. Install dependencies

```bash
npm install
```

If a committed `package-lock.json` is available, use `npm ci` instead to install the locked dependency versions.

### 3. Configure environment variables

Create a `.env` file in the frontend root directory, alongside `package.json`.

If the repository includes an `.env.example` file, copy it first:

macOS / Linux / Git Bash:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Example configuration:

```dotenv
VITE_API_URL=http://localhost:5000/api
```

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Base URL of the backend REST API. |

Use the exact variable name expected by the project's Axios configuration. The URL and port above are examples and must match the running backend.

For example, the Axios configuration may use:

```javascript
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default axiosInstance;
```

This example only illustrates the base URL configuration. Keep the project's existing authentication interceptors and other Axios options.

Vite exposes client-side environment variables with the `VITE_` prefix. Do not store private credentials, JWT signing secrets or database connection strings in frontend environment variables.

### 4. Start the backend API

In a separate terminal, start the backend using its setup instructions and confirm that MongoDB is connected.

The example backend address is:

```text
http://localhost:5000
```

The backend must allow the frontend's origin in its CORS configuration.

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL printed in the terminal, typically:

```text
http://localhost:5173
```

Register a new account or log in to an existing account to access the dashboard and manage tasks.

Restart the Vite development server after modifying environment variables.

## Available Scripts

The following are typical Vite scripts. Check the project's `package.json` for its actual script definitions.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create an optimized production build. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint, if configured. |

## Project Structure

The frontend is organized as follows:

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginForm.jsx
│   │   │   └── RegisterForm.jsx
│   │   ├── common/
│   │   │   ├── ClearCompletedModal.jsx
│   │   │   ├── DeleteModal.jsx
│   │   │   └── TablePagination.jsx
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   └── task/
│   │       ├── CategoryOverview.jsx
│   │       ├── DraggableTask.jsx
│   │       ├── RecentTask.jsx
│   │       ├── StatsCard.jsx
│   │       ├── TaskBoard.jsx
│   │       ├── TaskColumn.jsx
│   │       ├── TaskModal.jsx
│   │       ├── TaskProgress.jsx
│   │       └── TaskTable.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── hooks/
│   │   └── useApi.js
│   ├── layout/
│   │   └── DashboardLayout.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Task.jsx
│   ├── routes/
│   │   ├── AppRoutes.jsx
│   │   ├── ProtectedRoutes.jsx
│   │   └── PublicRoutes.jsx
│   ├── services/
│   │   ├── authService.js
│   │   ├── axiosInstance.js
│   │   └── taskService.js
│   ├── style/
│   ├── App.jsx
│   └── main.jsx
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── vite.config.js
└── README.md
```

- **Components:** Reusable interface elements, layouts, task views and confirmation modals.
- **Context:** Shared authentication state.
- **Hooks:** Reusable API request, loading and error handling logic.
- **Layout:** Dashboard page shell.
- **Pages:** Application screens and page-level state.
- **Routes:** Route definitions and authentication guards.
- **Services:** Shared Axios configuration and functions for communicating with the backend.
- **Styles:** Application-specific CSS and responsive styling.

## Production Build

Configure the frontend's production API URL before building the application.

```bash
npm run build
```

Vite normally generates the production files in the `dist/` directory.

To preview the build locally:

```bash
npm run preview
```

Deploy the generated static files to a suitable hosting service. When using React Router with browser history, configure the host to serve `index.html` for client-side routes that do not match a static file, without intercepting backend API requests.

## Manual Verification Checklist

After starting both the frontend and backend:

- [ ] Register a new account and log in.
- [ ] Confirm unauthenticated users cannot access protected pages.
- [ ] Open the dashboard and verify that task statistics load.
- [ ] Add a task in each category.
- [ ] Edit a task and verify the saved changes.
- [ ] Mark a task complete and reopen it.
- [ ] Switch between table and board views.
- [ ] Move a task between board columns and verify its saved status.
- [ ] Search for a task by title without submitting the search manually.
- [ ] Verify category filters and pagination.
- [ ] Delete an individual task using the confirmation dialog.
- [ ] Clear completed tasks without removing pending tasks.
- [ ] Verify loading states, error messages and mobile responsiveness.
- [ ] Log out and verify that protected pages are no longer accessible.

## Troubleshooting

| Issue | Suggested check |
| --- | --- |
| API requests fail | Verify the backend is running and the frontend API base URL is correct. |
| CORS error | Configure the backend to allow the frontend's actual origin. |
| Login or task requests return 401 | Check authentication state and whether the expected access token is being sent. |
| Environment changes do not take effect | Restart the Vite development server and verify the variable name. |
| Port already in use | Open the alternative URL printed by Vite and update backend CORS if necessary. |
| Refreshing a deployed page returns 404 | Configure the hosting service's SPA route fallback. |
| Search results do not update | Verify the debounce, Axios query parameters and backend search filter. |

## Version Control

- Do not commit `node_modules/`, `dist/` or local environment files.
- Commit `.env.example` with safe example values.
- Commit `package-lock.json` for consistent dependency installation.

## Author

Syed Shaheer Aamir
