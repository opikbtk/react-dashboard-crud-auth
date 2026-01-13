# React Dashboard CRUD with Authentication

This is a complete Frontend Portfolio Project demonstrating a React Dashboard with Authentication and CRUD operations.

## Features

- **Authentication**: Login flow with token storage (mocked).
- **Protected Routes**: Dashboard access only for authenticated users.
- **CRUD Operations**: Manage Products (List, Add, Edit, Delete).
- **API Integration**: Fetches data from [DummyJSON](https://dummyjson.com/products).
- **UI/UX**: Responsive design using Tailwind CSS, Toast notifications.

## Tech Stack

- React + Vite
- React Router DOM
- Axios
- Tailwind CSS
- React Toastify
- Lucide React (Icons)

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

3. **Login Credentials** (Mock)
   - Email: `admin@example.com`
   - Password: `password`

## Project Structure

- `src/components`: Reusable UI components.
- `src/context`: React Context (Auth).
- `src/layouts`: Page layouts (Dashboard).
- `src/pages`: Feature pages.
- `src/services`: API logic.

## Build

To build for production:
```bash
npm run build
```
