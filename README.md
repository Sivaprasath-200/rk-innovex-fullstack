# TaskFlow Pro — Enterprise Project & Task Management System

TaskFlow Pro is a production-ready, full-stack monorepo application built with **Node.js, Express, MongoDB/Mongoose**, and **React (Vite + Tailwind CSS)**. It implements a scalable RESTful API with JWT authentication, Role-Based Access Control (RBAC), request validation, centralized error handling, automated integration testing, and a responsive single-page application.

---

## System Architecture & Tech Stack

### Backend (`/backend`)
- **Runtime & Framework**: Node.js, Express.js
- **Database & ODM**: MongoDB, Mongoose
- **Authentication & Security**: `jsonwebtoken` (JWT), `bcryptjs` (10 salt rounds), `helmet`, `cors`, `express-rate-limit`
- **Validation & Error Handling**: `express-validator`, custom `ApiError` class, centralized `errorHandler`
- **Testing**: Jest, Supertest, `mongodb-memory-server`

### Frontend (`/frontend`)
- **Framework & Build Tool**: React 18, Vite
- **Routing & State**: React Router DOM v6, React Context (`AuthContext`)
- **HTTP Client**: Axios with JWT request/response interceptors
- **Styling & Icons**: Tailwind CSS, `lucide-react`

---

## Project Folder Structure

```text
/
├── backend/
│   ├── src/
│   │   ├── config/         (db.js, env.js)
│   │   ├── controllers/    (authController.js, taskController.js, userController.js)
│   │   ├── middleware/     (authMiddleware.js, roleMiddleware.js, errorMiddleware.js, validateMiddleware.js)
│   │   ├── models/         (User.js, Task.js)
│   │   ├── routes/         (authRoutes.js, taskRoutes.js, userRoutes.js)
│   │   ├── utils/          (generateToken.js, ApiError.js)
│   │   ├── app.js          (Express app setup without app.listen for testing)
│   │   └── server.js       (Server entry point)
│   ├── scripts/
│   │   └── seed.js         (Database seed script)
│   ├── tests/
│   │   └── api.test.js     (Jest + Supertest automated integration tests)
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/            (axiosInstance.js with JWT interceptor)
│   │   ├── components/     (Navbar.jsx, ProtectedRoute.jsx, TaskCard.jsx, TaskModal.jsx)
│   │   ├── context/        (AuthContext.jsx)
│   │   ├── pages/          (Login.jsx, Signup.jsx, Dashboard.jsx, AdminPanel.jsx)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## Environment Variables

### Backend (`backend/.env`)
| Variable | Description | Default |
| :--- | :--- | :--- |
| `NODE_ENV` | Runtime environment (`development` / `production`) | `development` |
| `PORT` | Express server port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/taskflow_pro` |
| `JWT_SECRET` | Secret key for signing JWTs | `your_super_secret_jwt_key_change_in_production` |
| `JWT_EXPIRES_IN` | JWT expiration duration | `7d` |
| `CLIENT_URL` | Allowed CORS origin for the frontend | `http://localhost:5173` |

### Frontend (`frontend/.env`)
| Variable | Description | Default |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Base URL for backend API requests | `http://localhost:5000/api/v1` |

---

## Local Setup Instructions

1. **Clone / Open the repository** and ensure **Node.js (v18+)** and **MongoDB** are installed.
2. **Configure environment variables**:
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```
3. **Install dependencies**:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
4. **Seed the database** (creates Admin, Standard User, and 6 sample tasks):
   ```bash
   cd backend
   npm run seed
   ```
   - **Admin**: `admin@example.com` / `Admin@123`
   - **User**: `user@example.com` / `User@123`
5. **Run automated API tests**:
   ```bash
   cd backend
   npm test
   ```
6. **Start development servers**:
   - Backend: `cd backend && npm run dev`
   - Frontend: `cd frontend && npm run dev`

---

## REST API Endpoint Documentation

Base URL: `/api/v1`

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/signup` | Public | Register a new user (default role: `user`) |
| `POST` | `/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/auth/me` | Private | Get current authenticated user profile |
| `GET` | `/tasks` | Private | List tasks (own tasks for `user`, all tasks for `admin`; supports `page`, `limit`, `status`, `priority`) |
| `POST` | `/tasks` | Private | Create a new task |
| `PUT` | `/tasks/:id` | Private | Update a task (owner or `admin`) |
| `DELETE` | `/tasks/:id` | Private | Delete a task (owner or `admin`) |
| `GET` | `/users` | Admin Only | List all registered users |
