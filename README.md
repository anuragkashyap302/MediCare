# MediCare

MediCare is a full-stack hospital and appointment management system with three coordinated apps:

- a patient-facing web app for browsing doctors, services, and booking appointments
- an admin dashboard for managing doctors, services, and bookings
- an Express/MongoDB backend that powers authentication, scheduling, payments, and file uploads

The project is built to support real hospital workflows: patients discover care, doctors manage their schedules, and admins oversee operations from one connected platform.

## Live Demo

- Patient Frontend: [https://medicare-frontend-8miz.onrender.com](https://medicare-frontend-8miz.onrender.com)
- Admin Dashboard: [https://medicare-admin-0my6.onrender.com](https://medicare-admin-0my6.onrender.com)

## Live Flow

```mermaid
flowchart LR
  Patient[Patient Frontend] --> API[Express API]
  Admin[Admin Dashboard] --> API
  API --> DB[(MongoDB)]
  API --> Clerk[Clerk Auth]
  API --> Stripe[Stripe Payments]
  API --> Cloudinary[Cloudinary Uploads]
```

## Key Features

### Patient Frontend

- browse doctors and view doctor detail pages
- explore medical services and service detail pages
- book appointments and service appointments
- view appointment and payment verification pages
- contact the hospital through a dedicated contact flow
- access a doctor/admin login experience for role-based management

### Admin Dashboard

- protected dashboard access with Clerk authentication
- add, list, edit, and manage doctors
- manage hospital services
- review appointments and service appointments
- access dashboard and service dashboard views for operational control

### Backend API

- REST API built with Express and MongoDB
- doctor, service, appointment, and service-appointment routes
- JWT-based doctor authorization for protected updates
- Clerk-based patient authentication for booking flows
- Stripe payment confirmation and cancellation handling
- Cloudinary image uploads for doctors and services

## Tech Stack

- Frontend: React, Vite, React Router, Tailwind CSS, Clerk, Axios, React Hot Toast
- Admin: React, Vite, React Router, Tailwind CSS, Clerk, Lucide React
- Backend: Node.js, Express, MongoDB, Mongoose, Clerk Express, Stripe, Cloudinary, Multer

## Repository Structure

```text
MediCare/
├── frontend/   # Patient-facing React app
├── admin/      # Admin / doctor dashboard React app
├── backend/    # Express API and database integration
└── README.md   # Project overview and setup guide
```

## Main Application Areas

### Frontend routes

- `/` home page
- `/doctors` list of doctors
- `/doctors/:id` doctor details
- `/services` list of services
- `/services/:id` service details
- `/appointments` appointment booking and management
- `/contact` contact page
- `/doctor-admin/login` doctor login
- `/doctor-admin/:id` doctor dashboard
- `/doctor-admin/:id/appointments` doctor appointment list
- `/doctor-admin/:id/profile/edit` doctor profile edit
- `/appointment/success` and `/appointment/cancel` payment verification
- `/service-appointment/success` and `/service-appointment/cancel` service payment verification

### Admin routes

- `/` landing page for the admin portal
- `/h` protected admin home
- `/add` add doctor
- `/list` list doctors
- `/appointments` appointment management
- `/service-dashboard` service dashboard
- `/add-service` add service
- `/list-service` list services
- `/service-appointments` service appointment management

### Backend routes

- `/api/doctors`
- `/api/services`
- `/api/appointments`
- `/api/service-appointments`

## Environment Variables

Create the required `.env` files in each app before running the project.

### Backend

```env
MONGODB_URI=
JWT_SECRET=
STRIPE_SECRET_KEY=
FRONTEND_URL=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
MAJOR_ADMIN_ID=
```

### Frontend

```env
VITE_CLERK_PUBLISHABLE_KEY=
```

### Admin

```env
VITE_CLERK_PUBLISHABLE_KEY=
```

> Keep real secret values out of the public repository.

## Local Setup

### 1. Install dependencies

Run this inside each folder:

```bash
cd backend
npm install

cd ../frontend
npm install

cd ../admin
npm install
```

### 2. Start the backend

```bash
cd backend
npm start
```

The API runs on `http://localhost:4000`.

### 3. Start the patient frontend

```bash
cd frontend
npm run dev
```

Vite typically serves this app on `http://localhost:5173`.

### 4. Start the admin dashboard

```bash
cd admin
npm run dev
```

Vite typically serves this app on `http://localhost:5174`.

## Available Scripts

### Frontend

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run lint` - run ESLint
- `npm run preview` - preview production build

### Admin

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run lint` - run ESLint
- `npm run preview` - preview production build

### Backend

- `npm start` - run the API with Nodemon

## How the System Works

1. Patients browse doctors or services in the frontend.
2. A booking request is sent to the backend API.
3. Clerk protects authenticated patient and admin flows.
4. Doctors and admins manage schedules, availability, and records from their dashboards.
5. Payments are verified through Stripe checkout success and cancel flows.
6. Uploaded images are stored through Cloudinary, while structured data lives in MongoDB.

## API Summary

The backend provides endpoints for:

- listing, creating, updating, and deleting doctors
- listing, creating, updating, and deleting services
- creating, confirming, cancelling, and reviewing appointments
- patient-specific appointment retrieval
- stats and summary endpoints for dashboard views

## Notes for Deployment

- Production frontend URL: `https://medicare-frontend-8miz.onrender.com`
- Production admin URL: `https://medicare-admin-0my6.onrender.com`
- Update the allowed frontend origins in `backend/server.js` when deploying to new domains.
- Set production values for Clerk, MongoDB, Stripe, and Cloudinary before deploying.
- Make sure the frontend and admin apps point to the deployed backend URL.

## Why This Project Stands Out

MediCare is not just a booking form. It is a role-based hospital workflow system that combines patient discovery, doctor operations, admin oversight, online payments, and media handling into one product.

That makes it a strong portfolio project because it demonstrates full-stack architecture, secure auth flows, payment integration, and real-world CRUD management across multiple user roles.