# User Management Dashboard

A professional, responsive user management dashboard built with React, Vite, Axios, and React Toastify.

## Project Overview

This application allows administrators to view, search, filter, sort, paginate, add, edit, and delete users using a clean dashboard interface. It fetches user data from the JSONPlaceholder API, normalizes records, and manages UI state with functional React hooks.

## Features

- Fetches user data from `https://jsonplaceholder.typicode.com/users`
- Converts `name` into `firstName` and `lastName`
- Defaults `department` to `IT` when missing
- Real-time search by first name, last name, and email
- Filter popup for first name, last name, email, and department
- Sorting support with ascending/descending toggles
- Pagination with selectable page sizes (10, 25, 50, 100)
- Add and edit user modal with validation
- Delete confirmation modal
- Loading spinner and empty state UI
- Toast notifications for success and error feedback
- Responsive layout for desktop, tablet, and mobile

## Installation

1. Clone the repository or copy files into your workspace.
2. Open a terminal in the project folder.
3. Run:

```bash
npm install
```

4. Start the app:

```bash
npm run dev
```

5. Open the local development URL shown in the terminal.

## Folder Structure

```
user-management-dashboard/
├── src/
│   ├── api/
│   │   └── userService.js
│   ├── components/
│   │   ├── ConfirmDelete.jsx
│   │   ├── EmptyState.jsx
│   │   ├── FilterPopup.jsx
│   │   ├── Header.jsx
│   │   ├── Loader.jsx
│   │   ├── Pagination.jsx
│   │   ├── SearchBar.jsx
│   │   ├── UserForm.jsx
│   │   ├── UserRow.jsx
│   │   └── UserTable.jsx
│   ├── hooks/
│   │   └── useUsers.js
│   ├── styles/
│   │   ├── App.css
│   │   ├── FilterPopup.css
│   │   ├── Header.css
│   │   ├── Loader.css
│   │   ├── Modal.css
│   │   ├── Pagination.css
│   │   ├── SearchBar.css
│   │   ├── UserForm.css
│   │   └── UserTable.css
│   ├── utils/
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Libraries Used

- React 18
- Vite
- Axios
- React Icons
- React Toastify

## Assumptions

- JSONPlaceholder API does not persist POST/PUT/DELETE changes, so the UI updates are reflected locally after a successful API response.
- Department values are either read from the API or default to `IT`.
- The app uses client-side sort, filter, and search on the fetched user dataset.

## Challenges

- JSONPlaceholder returns user data without a dedicated department field; this project normalizes records and adds default values.
- Ensuring pagination and filters remain synchronized after changes required careful state handling.

## Future Improvements

- Add a dedicated user details drawer or profile view.
- Add real API authentication and role-based permissions.
- Improve filter UI with selectable department chips.
- Add animations for modal transitions.

## Screenshots

![Dashboard Home](./screenshot-example-1.png)

> Note: Replace the screenshot assets with actual images if available.
