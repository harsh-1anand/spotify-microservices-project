# 🎵 Spotify Clone – Microservices Architecture

A Spotify-inspired music streaming platform built using **React, Node.js, TypeScript, MongoDB, PostgreSQL, and Redis**. The project follows a microservices-based architecture, separating user management, music management, and administrative operations into independent services.

The platform provides user authentication, album and song management, music browsing, and a music playback interface.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [Microservices](#-microservices)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Database Design](#-database-design)
- [How the Application Works](#-how-the-application-works)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)

---

## 🚀 Project Overview

This project is a full-stack music streaming application inspired by Spotify.

Instead of building the entire backend as a single monolithic application, the system is divided into independent services. Each service is responsible for a specific business domain.

The architecture consists of:

1. **Frontend:** Provides the user interface for browsing and playing music.
2. **User Service:** Handles user registration, authentication, and profile management.
3. **Admin Service:** Handles administrative operations, including album management and media uploads.
4. **Song Service:** Manages songs, albums, music-related data, and caching.

Each backend service operates independently and communicates through APIs.

## ✨ Features

### 👤 User Features
- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- User profile retrieval.
- Browse available albums and songs.
- View album details and playlists.
- Music playback interface.
- Search and navigate through music content.

### 🛠️ Admin Features
- Admin authentication.
- Create and manage albums.
- Upload album thumbnails.
- Store and manage media using Cloudinary.
- Manage music-related content.

### 🎧 Music Features
- Retrieve all available albums.
- Retrieve songs.
- Fetch songs belonging to a particular album.
- Redis caching for frequently requested data.
- Music playback through the frontend player.

---

## 🏗️ System Architecture

The application follows a microservices architecture.

```text
                    ┌──────────────────────┐
                    │      FRONTEND        │
                    │    React + Vite      │
                    └──────────┬───────────┘
                               │
                 ┌─────────────┼─────────────┐
                 │             │             │
                 ▼             ▼             ▼
          ┌────────────┐ ┌────────────┐ ┌────────────┐
          │   USER     │ │   ADMIN    │ │   SONG     │
          │  SERVICE   │ │  SERVICE   │ │  SERVICE   │
          │  Port 5000 │ │  Port 7000 │ │  Port 8000 │
          └─────┬──────┘ └─────┬──────┘ └─────┬──────┘
                │              │             │
                ▼              ▼             ▼
             MongoDB        PostgreSQL      PostgreSQL
                              │             │
                           Cloudinary       Redis
```

### Service Responsibilities

| Service | Responsibility | Database / Storage |
|---|---|---|
| User Service | Authentication and user management | MongoDB |
| Admin Service | Album administration and media uploads | PostgreSQL, Cloudinary |
| Song Service | Song and album data, caching | PostgreSQL, Redis |
| Frontend | User interface and music player | React application |

---

## 🧰 Technology Stack

### Frontend
- React.js
- TypeScript
- Vite
- CSS
- React Context API

### Backend
- Node.js
- Express.js
- TypeScript
- REST APIs
- JWT Authentication
- bcrypt

### Databases and Caching
- MongoDB
- Mongoose
- PostgreSQL
- Neon Database
- Redis

### Cloud and Storage
- Cloudinary for image/media storage
- Redis Cloud for remote caching
- Neon for managed PostgreSQL hosting

### Development Tools
- Git and GitHub
- Postman
- VS Code
- npm
- Docker (where applicable)

---

## 📁 Project Structure

```text
spotify-clone-project/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── AlbumCard.tsx
│       │   ├── Layout.tsx
│       │   ├── Loading.tsx
│       │   ├── Navbar.tsx
│       │   ├── PlayListCard.tsx
│       │   ├── Player.tsx
│       │   ├── Sidebar.tsx
│       │   └── SongCard.tsx
│       │
│       ├── context/
│       │   ├── SongContext.tsx
│       │   └── UserContext.tsx
│       │
│       ├── pages/
│       │   ├── Admin.tsx
│       │   ├── Album.tsx
│       │   ├── Home.tsx
│       │   ├── Login.tsx
│       │   ├── PlayList.tsx
│       │   └── Register.tsx
│       │
│       ├── App.tsx
│       ├── main.tsx
│       └── index.css
│
├── user service/
│   └── src/
│       ├── controller.ts
│       ├── middleware.ts
│       ├── model.ts
│       ├── route.ts
│       ├── index.ts
│       └── TryCatch.ts
│
├── admin service/
│   └── src/
│       ├── config/
│       │   ├── dataUri.ts
│       │   └── db.ts
│       ├── controller.ts
│       ├── middleware.ts
│       ├── route.ts
│       ├── index.ts
│       └── TryCatch.ts
│
├── song service/
│   └── src/
│       ├── config/
│       │   └── db.ts
│       ├── controller.ts
│       ├── route.ts
│       ├── index.ts
│       └── TryCatch.ts
│
├── .gitignore
└── README.md
```

---

## 🔧 Microservices

### 1. User Service

**Port:** `5000`

Responsible for managing users and authentication.

Key responsibilities:
- User registration.
- User login.
- Password hashing using bcrypt.
- JWT token generation.
- Authentication middleware.
- Fetching authenticated user details.

**Database:** MongoDB with Mongoose.

### 2. Admin Service

**Port:** `7000`

Responsible for administrative operations and managing music content.

Key responsibilities:
- Admin authentication.
- Album creation.
- Handling image uploads.
- Uploading media to Cloudinary.
- Storing album information in PostgreSQL.
- Communicating with the User Service for token verification.

**Database:** PostgreSQL (Neon).

**Media Storage:** Cloudinary.

### 3. Song Service

**Port:** `8000`

Responsible for retrieving and managing music-related information.

Key responsibilities:
- Fetching all albums.
- Fetching songs.
- Retrieving songs belonging to an album.
- Managing music-related database operations.
- Caching frequently requested data using Redis.

**Database:** PostgreSQL (Neon).

**Caching:** Redis.

---

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Git
- MongoDB (local installation or MongoDB Atlas)
- PostgreSQL database (or Neon)
- Redis (local installation or Redis Cloud)
- Cloudinary account

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/spotify-microservices-project.git

cd spotify-microservices-project
```

### 2. Install Dependencies

Install dependencies separately for each service.

**Frontend:**

```bash
cd frontend
npm install
```

**User Service:**

```bash
cd "../user service"
npm install
```

**Admin Service:**

```bash
cd "../admin service"
npm install
```

**Song Service:**

```bash
cd "../song service"
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside each backend service directory.

Configure the required environment variables according to the application's source code and service configuration.

Refer to the Environment Variables section below.

### 4. Start the Backend Services

Open separate terminal windows.

**Terminal 1 – User Service**

```bash
cd "user service"
npm run dev
```

**Terminal 2 – Admin Service**

```bash
cd "admin service"
npm run dev
```

**Terminal 3 – Song Service**

```bash
cd "song service"
npm run dev
```

Make sure all three services start successfully.

### 5. Start the Frontend

**Terminal 4:**

```bash
cd frontend
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

The following is a configuration reference. Match the variable names with the actual names used in each service's source code before running the application.

### User Service

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SEC=your_jwt_secret
```

### Admin Service

```env
PORT=7000
DATABASE_URL=your_neon_postgresql_connection_string

Cloud_Name=your_cloudinary_cloud_name
Cloud_Api_Key=your_cloudinary_api_key
Cloud_Api_Secret=your_cloudinary_api_secret

User_URL=http://localhost:5000
```

### Song Service

```env
PORT=8000
DATABASE_URL=your_neon_postgresql_connection_string

REDIS_HOST=your_redis_host
REDIS_PORT=your_redis_port
REDIS_USERNAME=default
REDIS_PASSWORD=your_redis_password
```

**Important:** These are illustrative environment variable names. Check the actual variable names referenced in the respective source files. Never upload `.env` files, passwords, JWT secrets, or API keys to GitHub.

---

## 🔗 API Endpoints

The following endpoints represent the main API functionality. Confirm the exact paths and HTTP methods in each service's `route.ts` before using them.

### User Service

Base URL:

```text
http://localhost:5000
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/user/register` | Register a user |
| POST | `/api/v1/user/login` | Login a user |
| GET | `/api/v1/user/me` | Get authenticated user details |

### Admin Service

Base URL:

```text
http://localhost:7000
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/admin/album/new` | Create a new album |

### Song Service

Base URL:

```text
http://localhost:8000
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/album/all` | Retrieve all albums |

Additional song and album routes depend on the implementation in `song service/src/route.ts`.

---

## 🗄️ Database Design

The application uses different databases depending on the service's responsibilities.

### MongoDB – User Service

MongoDB stores user information.

Typical user information includes:
- User ID
- Name
- Email
- Hashed password
- Account timestamps

Mongoose is used to define models and interact with MongoDB.

### PostgreSQL – Admin and Song Services

PostgreSQL stores structured music-related information.

The database is used for:
- Album information
- Song information
- Album and song relationships
- Administrative content management

Neon provides managed PostgreSQL hosting.

### Redis – Caching Layer

Redis improves performance by storing frequently requested data in memory.

The Song Service uses caching for data such as:
- Album listings
- Song listings
- Songs belonging to a particular album

**Cache-aside approach:**

1. A request arrives at the Song Service.
2. The service checks Redis for the requested data.
3. If the data exists, Redis returns the cached result (cache hit).
4. If the data does not exist, the service fetches it from PostgreSQL (cache miss).
5. The result is stored in Redis.
6. Subsequent requests can be served from the cache.

This reduces repeated database queries and improves response time.

---

## 🔄 How the Application Works

### User Authentication Flow

1. A user opens the frontend.
2. The user registers or logs in.
3. The frontend sends credentials to the User Service.
4. The User Service verifies the credentials.
5. Passwords are stored securely using bcrypt hashing.
6. On successful login, a JWT is generated.
7. The frontend uses the token when accessing protected endpoints.
8. Other services can verify the user's identity through the authentication flow.

### Album Upload Flow

1. An authenticated admin submits album information.
2. The request reaches the Admin Service.
3. Authentication middleware verifies the JWT through the User Service.
4. Multer handles the uploaded file.
5. The file is uploaded to Cloudinary.
6. Album information and the resulting thumbnail URL are stored in PostgreSQL.
7. The album can subsequently be retrieved through the Song Service.

### Music Retrieval Flow

1. The frontend requests available albums or songs.
2. The request reaches the Song Service.
3. The service checks Redis for cached information.
4. On a cache hit, the cached data is returned.
5. On a cache miss, the service queries PostgreSQL.
6. The response is cached in Redis and returned to the frontend.
7. The frontend displays the music content.

---

## 🚧 Future Improvements

The following enhancements can be considered in future versions:

- [ ] Google OAuth authentication.
- [ ] Advanced music search and filtering.
- [ ] User-created playlists.
- [ ] Like and favorite functionality.
- [ ] Personalized music recommendations.
- [ ] Improved music streaming and playback controls.
- [ ] Subscription and payment integration.
- [ ] Docker Compose for managing all services.
- [ ] API Gateway for centralized routing.
- [ ] Message broker integration for asynchronous communication.
- [ ] Unit and integration testing.
- [ ] CI/CD pipeline and cloud deployment.
- [ ] Centralized logging and monitoring.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a new feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Make your changes.
4. Commit your changes.

```bash
git commit -m "Add: your feature description"
```

5. Push the branch.

```bash
git push origin feature/your-feature-name
```

6. Open a Pull Request.

---

## 👨‍💻 Author

**Harsh Anand**

B.Tech Computer Science and Engineering

GitHub: https://github.com/harsh-1anand

---

## ⭐ Support

If you find this project useful or interesting, consider giving the repository a ⭐ on GitHub!

**Built with React, TypeScript, Node.js, and Microservices Architecture.**