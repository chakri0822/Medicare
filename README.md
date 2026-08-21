# MediCare HMS — Hospital Management System

A resume-ready full-stack MERN hospital administration platform demonstrating authentication, RBAC, patient/doctor management, appointment scheduling, clinical records, billing, analytics, validation and secure REST APIs.

## Core modules
- JWT authentication + bcrypt password hashing
- Role-based access control: admin, receptionist, doctor
- Patient registration, unique patient IDs, search and records
- Doctor directory, specialization, experience, fee and status
- Appointment scheduling with active-doctor validation and double-booking prevention
- Appointment lifecycle: scheduled, confirmed, completed, cancelled, no-show
- Medical records: diagnosis, symptoms, notes, prescriptions and follow-up dates
- Billing: invoice numbers, line items, tax, totals, payment status and payment method
- Dashboard KPIs: patients, active doctors, open appointments, completed visits, today's appointments and paid revenue
- Mongoose relationships, timestamps and indexes
- Helmet, CORS, request-size limits, Morgan logging and centralized error handling
- Responsive React dashboard and reusable API/auth components

## Architecture
React/Vite → Axios → Express REST API → Middleware (JWT/RBAC/validation) → Controllers → Mongoose → MongoDB Atlas

## Data model
User, Patient, Doctor, Appointment, MedicalRecord, Invoice.

Appointments reference Patient and Doctor. Medical records reference Patient, Doctor and optionally Appointment. Invoices reference Patient and optionally Appointment.

## Local setup
Requirements: Node.js 20+ and MongoDB/MongoDB Atlas.

```bash
# from project root
npm install
npm run install-all

# create server/.env from server/.env.example
npm run dev
```

Frontend: http://localhost:5173
API: http://localhost:5000
Health check: GET /api/health

### Demo data
```bash
node server/src/seed.js
```

Demo admin: `admin@medicare.com` / `Admin@123`

## REST API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET/POST /api/patients`
- `GET/PUT/DELETE /api/patients/:id`
- `GET/POST /api/doctors`
- `PUT/DELETE /api/doctors/:id`
- `GET/POST /api/appointments`
- `PUT/DELETE /api/appointments/:id`
- `GET /api/dashboard`
- `GET/POST /api/medical-records`
- `PUT /api/medical-records/:id`
- `GET/POST /api/invoices`
- `PUT /api/invoices/:id`

## Resume bullets
**Hospital Management System | MongoDB, Express.js, React, Node.js**
- Developed a full-stack MERN hospital administration platform with **JWT authentication and role-based access control** for administrators, receptionists, and doctors.
- Built **RESTful APIs and MongoDB/Mongoose data models** for patient registration, doctor management, appointment scheduling, clinical records and billing workflows.
- Implemented **appointment conflict prevention, indexed patient/invoice identifiers, centralized error handling, secure middleware and a responsive analytics dashboard** for hospital operations.

## Interview story
A patient is registered and receives a unique ID. A receptionist selects the patient and an active doctor, then books a date/time. The API validates both references and checks existing active appointments for the same doctor/date/time before creating the booking. Doctors can record diagnosis and follow-up information. Reception staff can generate invoices and update payment status. The dashboard aggregates operational counts and paid revenue.

## Suggested production deployment
- MongoDB Atlas for database
- Render/Railway/Fly.io for Express API
- Vercel/Netlify for React frontend
- Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, and `PORT` as environment variables

## Next upgrades
Audit logs, prescription UI, patient detail pages, automated API tests, rate limiting, file uploads, email/SMS notifications, Docker and CI/CD.
