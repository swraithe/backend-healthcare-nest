# Healthcare Backend - NestJS

A simple and meaningful NestJS backend application for managing healthcare operations including patients, doctors, and appointments.

## Features

- **Patient Management**: Create, read, update, and delete patient records
- **Doctor Management**: Manage doctor profiles with specialization and license information
- **Appointment Scheduling**: Schedule and manage appointments between patients and doctors
- **RESTful API**: Clean REST endpoints for all operations
- **TypeORM Integration**: SQLite database with automatic schema synchronization
- **Input Validation**: Request validation using class-validator
- **CORS Enabled**: Ready for frontend integration

## Tech Stack

- [NestJS](https://nestjs.com/) - Progressive Node.js framework
- [TypeORM](https://typeorm.io/) - ORM for database operations
- [SQLite](https://www.sqlite.org/) - Lightweight database
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [class-validator](https://github.com/typestack/class-validator) - Validation decorators

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run start:dev

# Build for production
npm run build

# Start production server
npm run start:prod
```

## API Endpoints

### Patients

- `GET /patients` - Get all patients
- `GET /patients/:id` - Get patient by ID
- `POST /patients` - Create a new patient
- `PATCH /patients/:id` - Update patient
- `DELETE /patients/:id` - Delete patient

### Doctors

- `GET /doctors` - Get all doctors
- `GET /doctors/:id` - Get doctor by ID
- `POST /doctors` - Create a new doctor
- `PATCH /doctors/:id` - Update doctor
- `DELETE /doctors/:id` - Delete doctor

### Appointments

- `GET /appointments` - Get all appointments
- `GET /appointments?patientId=1` - Get appointments by patient
- `GET /appointments?doctorId=1` - Get appointments by doctor
- `GET /appointments/:id` - Get appointment by ID
- `POST /appointments` - Create a new appointment
- `PATCH /appointments/:id` - Update appointment
- `DELETE /appointments/:id` - Delete appointment

## Example Requests

### Create Patient

```bash
POST http://localhost:3000/patients
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "+1234567890",
  "dateOfBirth": "1990-01-15",
  "address": "123 Main St, City, State"
}
```

### Create Doctor

```bash
POST http://localhost:3000/doctors
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane.smith@example.com",
  "phone": "+1234567891",
  "specialization": "Cardiology",
  "licenseNumber": "MD12345"
}
```

### Create Appointment

```bash
POST http://localhost:3000/appointments
Content-Type: application/json

{
  "patientId": 1,
  "doctorId": 1,
  "appointmentDate": "2024-12-20T10:00:00Z",
  "notes": "Regular checkup",
  "status": "scheduled"
}
```

## Project Structure

```
src/
├── main.ts                 # Application entry point
├── app.module.ts           # Root module
├── patients/               # Patient module
│   ├── entities/
│   ├── dto/
│   ├── patients.controller.ts
│   ├── patients.service.ts
│   └── patients.module.ts
├── doctors/                # Doctor module
│   ├── entities/
│   ├── dto/
│   ├── doctors.controller.ts
│   ├── doctors.service.ts
│   └── doctors.module.ts
└── appointments/           # Appointment module
    ├── entities/
    ├── dto/
    ├── appointments.controller.ts
    ├── appointments.service.ts
    └── appointments.module.ts
```

## Database

The application uses SQLite with automatic schema synchronization. The database file (`healthcare.db`) will be created automatically on first run.

## Development

```bash
# Run in development mode with hot-reload
npm run start:dev

# Run tests
npm run test

# Run linting
npm run lint

# Format code
npm run format
```

## License

MIT

