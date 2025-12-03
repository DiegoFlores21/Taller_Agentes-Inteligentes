# Appointment Management Calendar

This project is an appointment management application that features a calendar for users to manage their appointments effectively. It consists of a client-side React application and a server-side Node.js application.

## Project Structure

```
appointment-management-calendar
├── client
│   ├── public
│   │   └── index.html
│   ├── src
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── pages
│   │   │   ├── Dashboard.tsx
│   │   │   └── CalendarPage.tsx
│   │   ├── components
│   │   │   ├── Calendar
│   │   │   │   ├── Calendar.tsx
│   │   │   │   └── index.ts
│   │   │   ├── AppointmentForm.tsx
│   │   │   ├── AppointmentList.tsx
│   │   │   └── Shared
│   │   │       └── Modal.tsx
│   │   ├── hooks
│   │   │   └── useAppointments.ts
│   │   ├── services
│   │   │   └── api.ts
│   │   ├── styles
│   │   │   └── globals.css
│   │   └── types
│   │       └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── server
│   ├── src
│   │   ├── index.ts
│   │   ├── app.ts
│   │   ├── controllers
│   │   │   └── appointments.controller.ts
│   │   ├── routes
│   │   │   └── appointments.routes.ts
│   │   ├── models
│   │   │   └── appointment.model.ts
│   │   ├── services
│   │   │   └── appointments.service.ts
│   │   ├── db
│   │   │   └── index.ts
│   │   └── types
│   │       └── index.d.ts
│   ├── package.json
│   └── tsconfig.json
├── tests
│   ├── client
│   │   └── components
│   │       └── Calendar.test.tsx
│   └── server
│       └── appointments.test.ts
├── .env.example
├── docker-compose.yml
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)
- TypeScript (for the server and client applications)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd appointment-management-calendar
   ```

2. Install dependencies for the client:
   ```
   cd client
   npm install
   ```

3. Install dependencies for the server:
   ```
   cd server
   npm install
   ```

### Running the Application

1. Start the server:
   ```
   cd server
   npm start
   ```

2. Start the client:
   ```
   cd client
   npm start
   ```

### Usage

- Navigate to `http://localhost:3000` to access the client application.
- Use the calendar to view and manage your appointments.

### Testing

To run tests for the client and server, use the following commands:

- For client tests:
  ```
  cd client
  npm test
  ```

- For server tests:
  ```
  cd server
  npm test
  ```

### Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

### License

This project is licensed under the MIT License. See the LICENSE file for details.