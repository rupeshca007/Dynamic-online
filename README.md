# Dynamic Online Platform for Local Engagement (Bangalore Explore)

A full-stack hyper-local community platform enabling Bengaluru residents to create, join, and manage communities while publishing and interacting with blogs, registering for local events, and accessing community resources.

Built with **React 18**, **Vite**, **React Router DOM**, **Node.js**, **Express.js**, **MongoDB**, **AWS S3**, **JWT with RBAC**, and **Docker**.

---

## 🌟 Key Features

- **Full-Stack Architecture**: Modern React 18 SPA (Vite) coupled with an Express.js RESTful API and MongoDB / Mongoose persistence.
- **Community Management**: Create, browse (by category & search), join, leave, and delete communities with member tracking and social links.
- **Interactive Blogs**: Publish blogs with rich text and cover images, like/heart stories in real-time, and participate in discussion comments.
- **Expeditions & Events**: Explore local photo walks and heritage walks with interactive lightbox galleries and RSVP registration.
- **JWT Authentication & RBAC**: Secure token-based auth (`user`, `moderator`, `admin`) with protected actions (e.g. only community creators/admins can delete communities).
- **Scalable Media Storage**: AWS S3 SDK v3 integration with presigned uploads (and seamless local disk storage fallback).
- **Docker Containerization**: Multi-container setup orchestrating MongoDB, Express Backend, and React Frontend via `docker-compose.yml`.
- **Modern Responsive Design**: Glassmorphism aesthetic with Tailwind CSS, custom dark mode, smooth micro-interactions, and mobile responsive drawers.

---

## 🚀 Tech Stack

- **Frontend**: React 18, Vite, React Router DOM v6, Tailwind CSS, Lucide React, Axios
- **Backend**: Node.js, Express.js, Mongoose, Multer, Multer-S3, Morgan, CORS
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JSON Web Tokens (JWT), bcryptjs password hashing, Role-Based Access Control (RBAC)
- **Cloud Storage**: AWS S3 (`@aws-sdk/client-s3`) with disk storage fallback
- **Containerization & DevOps**: Docker, Docker Compose

---

## 📁 Repository Structure

```
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection & AWS S3 / Multer config
│   │   ├── controllers/     # Auth, Community, Blog, Event, Upload controllers
│   │   ├── middleware/      # JWT Protect, RBAC, File Upload, Error Handler
│   │   ├── models/          # User, Community, Blog, Event Mongoose models
│   │   ├── routes/          # RESTful route definitions
│   │   ├── seeder.js        # Seed script for initial demo data
│   │   └── server.js        # Express server entry point
│   ├── Dockerfile           # Backend containerization
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, Footer, CommunityCard, BlogCard, Modals
│   │   ├── context/         # AuthContext (JWT state management)
│   │   ├── lib/             # Axios API client with JWT interceptor
│   │   ├── pages/           # React Router pages (Home, Communities, Blogs, etc.)
│   │   ├── App.jsx          # Route declarations and layout shell
│   │   ├── index.css        # Tailwind directives and glassmorphism styling
│   │   └── main.jsx         # React DOM root entry point
│   ├── index.html           # HTML template
│   ├── vite.config.js       # Vite configuration (port 3000)
│   ├── Dockerfile           # Multi-stage Vite containerization
│   ├── tailwind.config.js   # Tailwind CSS configuration
│   └── package.json
├── docker-compose.yml       # Multi-service orchestration (Mongo + Express + React)
└── README.md
```

---

## 🛠️ Quick Start & Local Development

### Option 1: Running Locally (Node.js & MongoDB)

#### 1. Start MongoDB
Ensure a MongoDB instance is running locally on port 27017 or use a MongoDB Atlas URI.

#### 2. Backend Setup
```bash
cd backend
npm install
npm run seed     # (Optional) Populates sample communities, blogs, and demo accounts
npm run dev      # Runs on http://localhost:5000
```

#### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev      # Runs on http://localhost:3000
```

---

### Option 2: Running with Docker Compose

Run all services (MongoDB, Express Backend, Next.js Frontend) in containers with a single command:

```bash
docker compose up --build
```

- Frontend will be available at `http://localhost:3000`
- Backend API will be available at `http://localhost:5000/api`
- MongoDB will be running on `mongodb://localhost:27017`

---

## 🔑 Demo Accounts

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@bangaloreexplore.com` | `adminpassword123` | Can delete/moderate any community or blog, post events |
| **Demo User** | `demo@bangaloreexplore.com` | `demo123password` | Can create/join communities, publish blogs, like & comment |

---

## 📡 RESTful API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/register`: Register new user
- `POST /api/auth/login`: Authenticate and receive JWT token
- `GET  /api/auth/me`: Get current authenticated user profile (`Protected`)
- `PUT  /api/auth/updatedetails`: Update user bio/avatar (`Protected`)

### Communities (`/api/communities`)
- `GET    /api/communities`: List communities with search & category filters
- `GET    /api/communities/:id`: Get single community with members & details
- `POST   /api/communities`: Create community with banner image upload (`Protected`)
- `PUT    /api/communities/:id`: Update community (`Creator / Admin`)
- `DELETE /api/communities/:id`: Delete community (`Creator / Admin`)
- `POST   /api/communities/:id/join`: Join community (`Protected`)
- `POST   /api/communities/:id/leave`: Leave community (`Protected`)

### Blogs (`/api/blogs`)
- `GET    /api/blogs`: List blogs with tag, category, and keyword search
- `GET    /api/blogs/:id`: Get blog post details
- `POST   /api/blogs`: Publish new blog with cover image upload (`Protected`)
- `PUT    /api/blogs/:id`: Edit blog (`Author / Admin`)
- `DELETE /api/blogs/:id`: Delete blog (`Author / Admin`)
- `POST   /api/blogs/:id/like`: Toggle like on a blog (`Protected`)
- `POST   /api/blogs/:id/comments`: Add comment to a blog post (`Protected`)

### Events & Expeditions (`/api/events`)
- `GET  /api/events`: List city expeditions and events
- `POST /api/events/:id/register`: RSVP / Register for an event

### Media Uploads (`/api/uploads`)
- `POST /api/uploads`: Upload file to AWS S3 (or local storage fallback) (`Protected`)

---

## 📄 License
MIT License