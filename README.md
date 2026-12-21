
# Job Application Tracker

A MERN Stack web application to manage and track job applications in one place.

## Features

- Add new job applications.
- View all job applications.
- Edit existing application details.
- Delete job applications.
- Track application status.
- Form validation for required fields.
- Prevent selecting future application dates.
- Store application data in MongoDB.

## Technologies Used

- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend library
- Node.js – Backend runtime
- CSS – Styling
- Mongoose – MongoDB object modelling

## Project Structure

```text
JobApplicationTracker/
├── backend/
│   ├── models/
│   │   └── Application.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/jagrutihingu29/JobApplicationTracker.git
cd JobApplicationTracker
```

### 2. Start MongoDB

Make sure MongoDB Community Server is installed and running locally.

### 3. Start the backend

```bash
cd backend
npm install
node server.js
```

Backend runs on:

`http://localhost:5000`

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in the terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | Get all applications |
| POST | /api/applications | Add an application |
| PUT | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |

## Validation

- Company name and job role are required.
- Application date cannot be in the future.
- Application status must be a supported value.

## Limitations

- MongoDB must be running locally.
- User authentication is not implemented.
- The application is not currently deployed online.

## Screenshots

Screenshots of the application will be added here.

## AI Development Experience – Code0

The following section will document 3–5 actual Code0 development activities, including the prompts used, AI assistance received, independent verification and final outcomes.

*To be completed after testing the Code0 activities.*

## Author

Jagruti Hingu
