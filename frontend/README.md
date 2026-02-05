# Prime Trade Frontend Developer Intern Assignment

## Project Overview

This project is a full-stack web application featuring a secure authentication system and a workspace management dashboard. It allows users to manage "Boards" (Notes) with real-time feedback and activity logging. The application is built with a focus on modularity, security, and responsive design.

## Tech Stack

### Frontend

* React.js (Vite)
* Tailwind CSS (Styling)
* Axios (API Integration)
* Lucide React (Iconography)
* React Hot Toast (Notifications)

### Backend

* Node.js & Express.js
* MongoDB Atlas (Cloud Database)
* JSON Web Tokens (JWT Authentication)
* Bcrypt.js (Password Hashing)

## Features

* User Authentication (Signup/Login) with JWT.
* Protected Dashboard routes.
* CRUD functionality for Workspace Boards.
* Activity History Log to track user actions.
* Responsive design for Mobile, Tablet, and Desktop.
* Search and Filter functionality.

## Environment Variables

### Backend Setup

Create a `.env` file in the backend directory:

* PORT=5000
* MONGO_URI=your_mongodb_atlas_connection_string
* JWT_SECRET=your_secure_random_string

## Installation and Setup

### 1. Clone the Repository

git clone <repository_url>
cd <repository_folder>

### 2. Backend Setup

cd backend
npm install
npm start

### 3. Frontend Setup

cd frontend
npm install
npm run dev

## Scaling for Production

To scale this application for a production environment, the following architectural improvements would be implemented:

1. Database Optimization: Implementing MongoDB indexing on the `user` and `createdAt` fields to ensure high-speed query execution as the data grows.
2. Session Management: Implementing a Refresh Token strategy to provide better security and a seamless user experience without frequent re-logins.
3. Caching: Integrating Redis for caching frequently accessed user profiles and activity logs to reduce database load.
4. Rate Limiting: Utilizing middleware like `express-rate-limit` to prevent brute-force attacks on authentication routes.
5. Load Balancing: Deploying the backend across multiple instances using a load balancer (like NGINX or AWS ELB) to handle high concurrent traffic.


## Demo Credentials

Email: test@example.com
Password: password123

