# High Street Gym

A full-stack gym class booking app — members can browse and book classes, trainers can manage their bookings, and managers can administer classes, activities, locations, and blog content. Includes bulk member/class import via XML upload.

## Tech stack

**Frontend**
- React 18 + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/) + [daisyUI](https://daisyui.com/)
- React Router
- Formik + Yup for form handling/validation
- Font Awesome icons

**Backend**
- Node.js / [Express](https://expressjs.com/)
- [MySQL](https://www.mysql.com/) (via `mysql2`)
- `bcryptjs` for password hashing
- `xml2js` for XML member/class import
- `express-fileupload` for file uploads

Structured as an **npm workspaces monorepo** (`backend/`, `frontend/`).

## Structure

```
high_street_gym/
├── backend/
│   └── src/
│       ├── server.js
│       ├── database.js
│       ├── middleware/auth.js       # API-key based auth
│       ├── models/
│       └── controllers/
├── frontend/
│   └── src/
│       ├── api/                     # API client functions
│       ├── common/                  # Shared layout components
│       ├── features/
│       │   ├── users/               # Login, register, profile
│       │   ├── bookings/
│       │   ├── blog/
│       │   └── xml/                 # Bulk import UI
│       └── router.jsx
├── database/
│   └── dump03.05.2024.sql           # Schema + seed data
└── xml/                             # Sample import files
```

## Running locally

Requires a running MySQL server.

```bash
npm install
mysql -u <user> -p high-street-gym < database/dump03.05.2024.sql

cp backend/.env.example backend/.env
# then fill in your database credentials

npm run backend    # starts the API on http://localhost:8080
npm run frontend   # starts the Vite dev server on http://localhost:5173
```

## Authentication

Login issues an `X-AUTH-KEY` header value, validated by the backend auth middleware against the user's stored key. Roles are `manager`, `trainer`, and `member`.
