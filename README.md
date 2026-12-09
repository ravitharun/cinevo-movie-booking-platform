<div align="center">

# Cinevo Movie Booking Platform

A microservices-based movie booking platform for users, theatre owners, and administrators.

React + TypeScript Frontend | Spring Boot Backend | Spring Cloud Gateway | MySQL

</div>

## Overview

Cinevo is a full-stack movie booking project organized into a React web application and independent Spring Boot services.

The platform is currently in active development. Authentication, role-based navigation, theatre administration, and the API gateway are partially implemented. Booking, payment, ticket, and complete catalogue workflows are planned or are in an early scaffold state.

## Current Features

### User

- User registration and login
- Role-protected user pages
- Home and location-based experience
- Movies, theatres, group booking, and booking screens
- JWT-based authentication flow on the backend

### Theatre / Business Admin

- Theatre admin registration and login
- Dashboard
- Theatre and theatre approval screens
- Screen, movie, show, booking, customer, and revenue pages
- Add theatre API

### Platform Admin

- Platform administrator dashboard
- Separate role-based protected route

### Backend

- Spring Cloud API gateway
- Centralized route forwarding
- Spring Security configuration
- JWT utilities
- MySQL JPA repositories
- Dockerfiles for gateway and core services

## System Architecture

```mermaid
flowchart LR
    Browser["Web Browser"]
    UI["React + TypeScript UI"]
    Gateway["API Gateway\nPort 8080"]
    User["User Service\nPort 8082"]
    Admin["Admin Service\nPort 8085"]
    Booking["Booking Service\nPort 8081"]
    Payment["Payment Service"]
    Ticket["Ticket Service"]
    UserDB[("User Database")]
    AdminDB[("Admin Database")]
    BookingDB[("Booking Database")]
    PaymentDB[("Payment Database")]
    TicketDB[("Ticket Database")]

    Browser --> UI
    UI -->|HTTP| Gateway
    Gateway -->|/api/user/**| User
    Gateway -->|/api/admin/**| Admin
    Gateway -. Planned routes .-> Booking
    Gateway -. Planned routes .-> Payment
    Gateway -. Planned routes .-> Ticket

    User --> UserDB
    Admin --> AdminDB
    Booking --> BookingDB
    Payment --> PaymentDB
    Ticket --> TicketDB
```

The API gateway is the public entry point for client requests. Each backend service owns a separate responsibility and uses its own database, isolated from the databases of the other services.

## Technology Stack

### Frontend

- React 19
- TypeScript
- Vite
- React Router
- Redux Toolkit
- Axios
- Tailwind CSS
- React Hook Form
- Recharts
- React Toastify
- Swiper

### Backend

- Java 17
- Spring Boot 4
- Spring Web
- Spring Security
- Spring Data JPA
- Spring Cloud Gateway
- JJWT
- Lombok
- Gradle
- MySQL

## Project Structure

```text
movie-booking-system/
|-- UI/
|   |-- public/
|   `-- src/
|       |-- Components/
|       |-- Pages/
|       |-- Services/
|       `-- Store/
`-- Server/
    |-- Api_Gateway/
    |-- User-Services/
    |-- Admin-Service/
    |-- Booking-Service/
    |-- Payment-Service/
    `-- Ticket-Service/
```

## Services and Ports

| Component       | Local URL                     | Status                 |
| --------------- | ----------------------------- | ---------------------- |
| React UI        | `http://localhost:5173`       | Implemented            |
| API Gateway     | `http://localhost:8080`       | Implemented            |
| User Service    | `http://localhost:8082`       | Implemented partially  |
| Booking Service | `http://localhost:8081`       | Scaffold / in progress |
| Admin Service   | `http://localhost:8085`       | Implemented partially  |
| Payment Service | Not assigned in configuration | Planned                |
| Ticket Service  | Not assigned in configuration | Planned                |

## Frontend Routes

### Public Routes

| Route            | Page               |
| ---------------- | ------------------ |
| `/user/login`    | User login         |
| `/user/register` | User registration  |
| `/admin/login`   | Admin login        |
| `/admin/signup`  | Admin registration |
| `/unauthorized`  | Access denied      |

### User Routes

| Route                | Page          |
| -------------------- | ------------- |
| `/`                  | Welcome page  |
| `/explore/home`      | User home     |
| `/explore/Movies`    | Movies        |
| `/explore/Theatres`  | Theatres      |
| `/user/GroupBooking` | Group booking |
| `/user/Booking`      | Booking       |

### Admin Routes

| Route                          | Page                             |
| ------------------------------ | -------------------------------- |
| `/admin/Dashboard`             | Admin dashboard                  |
| `/admin/Theatres`              | Theatre management               |
| `/admin/TheatreApprovalStatus` | Theatre approval requests        |
| `/admin/Screens`               | Screen management                |
| `/admin/Movies`                | Movie management                 |
| `/admin/Shows`                 | Show management                  |
| `/admin/Bookings`              | Booking management               |
| `/admin/Customers`             | Customer management              |
| `/admin/Revenue`               | Revenue management               |
| `/PlatformAdminDashboard`      | Platform administrator dashboard |

## API Routes

### API Gateway

| External Route  | Forwarded Service       |
| --------------- | ----------------------- |
| `/api/user/**`  | `http://localhost:8082` |
| `/api/admin/**` | `http://localhost:8085` |

### User Service

| Method | Route              | Description                            |
| ------ | ------------------ | -------------------------------------- |
| `GET`  | `/api/user/`       | Health/test response                   |
| `POST` | `/api/user/singup` | Register a user or administrator       |
| `GET`  | `/api/user/Singin` | Sign in with role, email, and password |

Example sign-in parameters:

```text
Role=User
useremail=user@example.com
userpassword=password
```

### Admin Service

| Method | Route                    | Description   |
| ------ | ------------------------ | ------------- |
| `POST` | `/api/admin/Add/Theater` | Add a theatre |

### Booking Service

| Method | Route          | Description                     |
| ------ | -------------- | ------------------------------- |
| `POST` | `/Book`        | Test booking endpoint           |
| `POST` | `/test/params` | Test request parameter endpoint |

The booking endpoints are currently development examples and are not yet part of a complete seat-locking or reservation workflow.

## Database Configuration

The system follows a database-per-service architecture. Each service owns and accesses its own MySQL database; services should not share a database or access another service's database directly. This keeps each service's data isolated and independently manageable.

The existing service configuration uses these databases:

| Service         | Default Database   |
| --------------- | ------------------ |
| User Service    | `UserServices`     |
| Admin Service   | `Admin-Services`   |
| Booking Service | `Booking-Services` |

Create all three databases before starting the services. Configure each service with only the connection details for its own database:

```sql
CREATE DATABASE `UserServices`;
CREATE DATABASE `Admin-Services`;
CREATE DATABASE `Booking-Services`;
```

Configure each service to use only its own database with the environment variables below.

Do not commit real database passwords, JWT secrets, payment credentials, or other secrets to this repository.

## Environment Variables

### Frontend

Create `UI/.env`:

```env
VITE_UserServices=http://localhost:8080/api
```

This base URL should point to the gateway. If the gateway runs on another host, replace the URL accordingly.

### User Service

```env
DB_URL=jdbc:mysql://localhost:3306/UserServices
DB_USERNAME=root
DB_PASSWORD=your_password
PORT=8082
```

### Admin Service

```env
DB_URL=jdbc:mysql://localhost:3306/Admin-Services
DB_USERNAME=root
DB_PASSWORD=your_password
PORT=8085
```

### Booking Service

```env
DB_USERNAME=root
DB_PASSWORD=your_password
PORT=8081
```

## Run Locally

### Prerequisites

- Java 17 or later
- Node.js and npm
- MySQL
- Gradle Wrapper included in each service

### 1. Start the User Service

```powershell
cd Server\User-Services\User-Services
.\gradlew.bat bootRun
```

### 2. Start the Admin Service

```powershell
cd Server\Admin-Service\Admin-Service
.\gradlew.bat bootRun
```

### 3. Start the Booking Service

```powershell
cd Server\Booking-Service\Booking-Service
.\gradlew.bat bootRun
```

### 4. Start the API Gateway

```powershell
cd Server\Api_Gateway\Api_Gateway
.\gradlew.bat bootRun
```

### 5. Start the Frontend

```powershell
cd UI
npm install
npm run dev
```

Open `http://localhost:5173`.

## Docker

Dockerfiles are available for:

- API Gateway
- User Service
- Admin Service

Example for the API gateway:

```powershell
cd Server\Api_Gateway\Api_Gateway
docker build -t cinevo-api-gateway .
docker run --env PORT=8080 -p 8080:8080 cinevo-api-gateway
```

The same pattern can be used for the User and Admin services. Docker Compose support and container networking should be added before a full multi-service deployment.

## Build and Test

Build the frontend:

```powershell
cd UI
npm run build
```

Run frontend lint checks:

```powershell
npm run lint
```

Test a Spring Boot service:

```powershell
cd Server\User-Services\User-Services
.\gradlew.bat test
```

The same test command can be used in the gateway and other service directories.

## Upcoming Work

- Complete seat selection and seat locking
- Add show, schedule, theatre, screen, and movie APIs
- Connect all frontend pages to backend APIs
- Complete booking creation and reservation lifecycle
- Add payment service with provider integration
- Generate QR and PDF tickets
- Validate and refresh JWT tokens securely
- Add refresh tokens and secure logout
- Add Redis for temporary seat reservation
- Add Kafka or RabbitMQ for asynchronous booking events
- Add service discovery and centralized configuration
- Add Docker Compose and Kubernetes deployment
- Add Swagger/OpenAPI documentation
- Add integration and end-to-end tests
- Improve database migrations and data seeding
- Add CI/CD pipelines and monitoring

## Security Notes

- Protect administrator and platform-administrator routes on both frontend and backend.
- Keep JWT signing keys outside source control.
- Restrict CORS origins to the actual frontend domains.
- Use HTTPS in production.
- Validate request DTOs and authorization claims in every service.
- Avoid storing raw passwords or sensitive payment information.

## Contributing

1. Create a feature branch.
2. Keep changes focused to one frontend or backend service.
3. Use clear route and service naming.
4. Add or update tests for changed behavior.
5. Build and test the affected component before opening a pull request.
