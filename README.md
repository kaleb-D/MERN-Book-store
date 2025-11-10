# Book Store — MERN Web App

A minimal, production-ready MERN (MongoDB, Express, React, Node) web application for managing and selling books. Provides user authentication, book catalog, shopping cart, and order management.

## Features
- User registration and authentication (JWT)
- Book catalog with search, filter, pagination
- Book CRUD (admin)
- Shopping cart and checkout (order creation)
- Responsive React frontend
- RESTful API with JSON responses
- Basic role-based access (user / admin)

## Tech stack
- Frontend: React, React Router, Axios, Tailwind/CSS (choose)
- Backend: Node.js, Express
- Database: MongoDB (Mongoose)
- Auth: JWT, bcrypt
- Build & Tooling: Webpack/Vite, npm/yarn

## Getting started

Prerequisites
- Node.js (>=16)
- npm or yarn
- MongoDB instance (local or hosted)

Clone
```
git clone https://github.com/your-org/book-store.git
cd book-store
```

Project layout (example)
```
/backend      # Express API
/frontend     # React app
/.env.example
```

Backend setup
```
cd backend
cp .env.example .env
# edit .env with your values
npm install
npm run dev       # start backend in dev mode (nodemon)
```

Frontend setup
```
cd frontend
cp .env.example .env
# edit API_URL in .env to point to backend
npm install
npm start         # start dev server
```

Environment example (.env)
```
# backend/.env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bookstore
JWT_SECRET=your_jwt_secret
NODE_ENV=development

# frontend/.env
REACT_APP_API_URL=http://localhost:5000/api
```

## Common scripts

Backend (in /backend)
- npm run dev — start with nodemon
- npm start — start production server
- npm test — run tests

Frontend (in /frontend)
- npm start — start dev server
- npm run build — create production build
- npm test — run tests

## API (examples)
Base: /api

Auth
- POST /api/auth/register — register user
- POST /api/auth/login — login, returns JWT
- GET /api/auth/me — get current user (protected)

Books
- GET /api/books — list books (query: search, category, page, limit)
- GET /api/books/:id — get book details
- POST /api/books — create book (admin)
- PUT /api/books/:id — update book (admin)
- DELETE /api/books/:id — delete book (admin)

Cart & Orders
- POST /api/cart — add/update cart (protected)
- GET /api/orders — list user orders (protected)
- POST /api/orders — create order (protected)
- GET /api/orders/:id — get order details (protected / admin)

## Database
- Use MongoDB; include seed script to create sample books and admin user.
- Example seed command:
```
cd backend
npm run seed
```

## Deployment
- Build frontend: cd frontend && npm run build
- Serve build with static middleware from backend or host on static host (Vercel/Netlify)
- Use environment variables in production and secure JWT_SECRET & DB credentials
- Consider using Docker Compose for multi-service deployment

## Testing
- Unit tests for backend routes and models (Jest, Supertest)
- Frontend component tests (React Testing Library)
- End-to-end tests (optional) with Cypress

## Contributing
- Fork the repo, create a feature branch, submit pull request
- Follow coding standards and include tests for new features

## License
- Specify your license (e.g., MIT)

## Troubleshooting
- Cannot connect to MongoDB: verify MONGO_URI and that DB is running
- CORS issues: ensure backend CORS allows frontend origin in development
