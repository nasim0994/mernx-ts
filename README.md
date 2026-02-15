# MERNX-TS

A full-stack **MERN** (MongoDB, Express, React, Node.js) application built with **TypeScript**, featuring a modern admin dashboard with role-based access control (RBAC).

---

## 🚀 Features

- **Full-Stack TypeScript**: Type-safe development across frontend and backend
- **Role-Based Access Control (RBAC)**: Admin and user roles with permission management
- **Modern UI**: React 19 with Tailwind CSS v4 and Lucide icons
- **Redux State Management**: Redux Toolkit with Redux Persist for state persistence
- **Authentication**: JWT-based authentication with secure token management
- **Form Validation**: React Hook Form with Zod schema validation
- **API Integration**: RTK Query for seamless API data fetching
- **Hot Module Replacement**: Vite for fast development experience
- **Production Ready**: Optimized build with single-port deployment

---

## 📋 Prerequisites

- **Node.js** v18+
- **npm** or **yarn**
- **MongoDB** (local or MongoDB Atlas)

---

## ⚙️ Installation

```bash
# Clone the repository
git clone <repo-url>
cd mernx-ts

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

### Configure `.env` file:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname

# JWT
JWT_ACCESS_SECRET=your_access_secret_key
JWT_ACCESS_EXPIRES_IN=1d
```

---

## 📁 Project Structure

```
mernx-ts/
├── app/                          # Backend application
│   ├── db/                       # Database connection
│   │   └── index.ts
│   ├── errors/                   # Error handling
│   │   ├── AppError.ts
│   │   ├── globalErrorhandler.ts
│   │   ├── handleCastError.ts
│   │   ├── handleDuplicateError.ts
│   │   ├── handleValidationError.ts
│   │   └── handleZodError.ts
│   ├── interface/                # TypeScript interfaces
│   │   ├── error.ts
│   │   └── index.d.ts
│   ├── middlewares/              # Express middlewares
│   │   ├── verifyPermission.ts
│   │   └── verifyValidate.ts
│   ├── modules/                  # Feature modules
│   │   ├── auth/                 # Authentication module
│   │   │   ├── authController.ts
│   │   │   ├── authInterface.ts
│   │   │   ├── authRoute.ts
│   │   │   ├── authService.ts
│   │   │   └── authValidation.ts
│   │   ├── role/                 # Role management
│   │   │   ├── roleController.ts
│   │   │   ├── roleInterface.ts
│   │   │   ├── roleModel.ts
│   │   │   ├── roleRoute.ts
│   │   │   ├── roleService.ts
│   │   │   └── roleValidation.ts
│   │   └── user/                 # User management
│   │       ├── userController.ts
│   │       ├── userInterface.ts
│   │       ├── userModel.ts
│   │       ├── userRoute.ts
│   │       ├── userService.ts
│   │       └── userValidation.ts
│   ├── routes/                   # API routes
│   │   └── index.ts
│   └── utils/                    # Utility functions
│       ├── catchAsync.ts
│       └── createToken.ts
│
├── client/                       # Frontend application (React)
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.*.json
│   └── src/
│       ├── main.tsx              # React entry point
│       ├── App.tsx
│       ├── index.css             # Global styles with Tailwind
│       ├── assets/               # Static assets
│       │   └── css/              # Additional styles
│       ├── components/           # React components
│       │   ├── modules/          # Feature-specific components
│       │   │   └── admin/
│       │   │       ├── AdminHeader.tsx
│       │   │       └── Sidebar.tsx
│       │   └── shared/           # Reusable components
│       │       ├── Spinner.tsx
│       │       └── Skeleton/
│       ├── interface/            # TypeScript interfaces
│       │   ├── global.d.ts
│       │   ├── globalInterface.ts
│       │   ├── roleInterface.ts
│       │   └── userInterface.ts
│       ├── layout/               # Layout components
│       │   ├── AdminLayout.tsx
│       │   └── MainLayout.tsx
│       ├── pages/                # Page components
│       │   ├── admin/
│       │   │   ├── Dashboard.tsx
│       │   │   ├── Profile/
│       │   │   ├── Role/
│       │   │   └── User/
│       │   ├── common/
│       │   │   └── Login.tsx
│       │   └── main/
│       │       └── Home.tsx
│       ├── redux/                # Redux store & slices
│       │   ├── baseApi.ts        # RTK Query setup
│       │   ├── store.ts
│       │   ├── features/
│       │   │   ├── role/
│       │   │   └── user/
│       │   └── hook/
│       │       └── hooks.ts
│       ├── routes/               # Route configuration
│       │   ├── adminRoutes.tsx
│       │   ├── commonRoutes.tsx
│       │   ├── mainRoutes.tsx
│       │   ├── index.ts
│       │   └── PrivateRoute.tsx
│       └── utils/                # Utilities
│           ├── loadComponent.tsx
│           └── verifyToken.ts
│
├── config/                       # Configuration files
│   └── index.ts
│
├── dist/                         # Build output
│   ├── app/
│   ├── client/
│   ├── config/
│   └── server.js
│
├── server.ts                     # Express server entry point
├── vite.config.ts                # Vite configuration
├── tsconfig.json                 # TypeScript root config
├── tailwind.config.ts            # Tailwind CSS config
├── eslint.config.js              # ESLint config
├── package.json
└── README.md
```

---

## 🚀 Running the Project

### Development Mode

Start both backend and frontend with hot reload:

```bash
npm run dev
```

**Running servers:**

- Backend API: `http://localhost:3000`
- Frontend: `http://localhost:3001`
- Vite proxy forwards `/api/*` requests to backend

### Production Build

Build the entire project:

```bash
npm run build
```

This builds:

- Backend TypeScript → `dist/server.js` and `dist/app/`
- Frontend React → `dist/client/`

### Start Production Server

```bash
npm start
```

Serve both frontend and backend from a **single port**:

- Frontend: `http://localhost:3000`
- API: `http://localhost:3000/api/*`

---

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Users

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Roles

- `GET /api/roles` - Get all roles
- `GET /api/roles/:id` - Get role by ID
- `POST /api/roles` - Create new role
- `PUT /api/roles/:id` - Update role
- `DELETE /api/roles/:id` - Delete role

---

## 🛠️ Available Scripts

```bash
# Development
npm run dev              # Run dev server (backend + frontend)

# Building
npm run build            # Build both backend and frontend
npm run build:server     # Build only backend
npm run build:client     # Build only frontend

# Production
npm start                # Start production server

# Development utilities
npm run vite             # Run Vite dev server only
```

---

## 🎨 Technology Stack

### Backend

- **Node.js** with **Express.js**
- **MongoDB** with **Mongoose**
- **TypeScript** for type safety
- **JWT** for authentication
- **Bcrypt** for password hashing
- **Zod** for schema validation

### Frontend

- **React 19** with **TypeScript**
- **Vite** for fast development
- **Tailwind CSS v4** for styling
- **Redux Toolkit** + RTK Query for state management
- **React Router** for navigation
- **React Hook Form** for form management
- **Zod** for form validation
- **Lucide React** for icons

### Development Tools

- **TypeScript ESLint** for code quality
- **Concurrently** for running multiple processes
- **ts-node-dev** for backend hot reload
- **Vite** for frontend hot module replacement

---

## 🔐 Authentication Flow

1. User logs in with credentials
2. Backend validates and returns JWT token
3. Token stored in Redux state with Redux Persist
4. Token sent in request headers for protected routes
5. Backend middleware verifies token
6. Role-based permissions checked

---

## 📝 Environment Variables

| Variable                | Default     | Description               |
| ----------------------- | ----------- | ------------------------- |
| `PORT`                  | 3000        | Backend server port       |
| `NODE_ENV`              | development | Environment mode          |
| `MONGODB_URI`           | -           | MongoDB connection string |
| `JWT_ACCESS_SECRET`     | -           | JWT signing secret        |
| `JWT_ACCESS_EXPIRES_IN` | 1d          | JWT expiration time       |

---

## 🎯 Key Features

### Admin Dashboard

- View all users and roles
- Create, update, delete users
- Manage roles and permissions
- User profile management
- Change password functionality

### Role-Based Access Control (RBAC)

- Admin role with full access
- User role with limited access
- Permission-based route protection
- Middleware for permission verification

### Form Handling

- React Hook Form for efficient form state
- Zod validation for type-safe schemas
- Real-time error display
- Toast notifications for feedback

### State Management

- Redux Toolkit for predictable state
- RTK Query for API data fetching
- Redux Persist for data persistence
- Redux DevTools support

---

## 💡 Getting Started

1. **Install dependencies**: `npm install`
2. **Configure MongoDB**: Update `MONGODB_URI` in `.env`
3. **Start development**: `npm run dev`
4. **Access application**: `http://localhost:3001`
5. **Login** with your credentials
6. **Explore** the admin dashboard

---

## 📄 License

ISC

---

## 👤 Author

Your Name

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📞 Support

For issues or questions, please create an issue on the repository.

---

**Happy coding! 🎉**
