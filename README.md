# frontend

This project is the **frontend** application scaffolded with React, Redux Toolkit, and React Router using vite.  
To speed up development, it uses **Plop.js** to auto-generate feature modules (slices, API services, pages, routes, and navbar items).

---

## Prerequisites

- Node.js v22.14.0 (or any LTS version)
- Yarn or npm (yarn is recommended)

## Installation

```bash
# install dependencies
npm install
# or
# yarn install
```

## Plop Generator: `module`

Use Plop to scaffold a new module end-to-end:

```bash
npx plop module
```

When prompted, enter your module name (e.g. `users` or `products`).

### What Gets Created

- **Redux slice** in `src/app/slices/<PascalName>Slice.js`
- **API service** in `src/services/apis/<lowerName>.js`
- **Page component** in `src/pages/<PascalName>/<PascalName>.jsx`
- **Reducer registration** injected into `src/app/store.js`
- **Route import** and `<Route>` entry in `src/components/AppRoutes.jsx`
- **Navbar menu item** appended in `src/components/navbar/Navbar.jsx`

---

## Running the App

```bash
npm run dev
# or
# yarn dev
```

## For icons we use MUI Icons (https://mui.com/material-ui/material-icons/)

```bash
---

Happy coding!

```
