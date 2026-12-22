# Job Application Tracker

A MERN Stack web application that helps users manage and track their job applications in one place.

## Features

- Add new job applications.
- View all saved job applications.
- Edit existing application details.
- Delete job applications.
- Track application status.
- Validate required form fields.
- Prevent selecting future application dates through frontend validation.
- Store application data in MongoDB.
- Connect React frontend with Express backend APIs.

## Technologies Used

- **MongoDB** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend library
- **Node.js** – Backend runtime
- **Mongoose** – MongoDB object modelling
- **CSS** – Styling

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
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/jagrutihingu29/JobApplicationTracker.git
cd JobApplicationTracker
```

### 2. Start MongoDB

Install MongoDB Community Server and make sure the MongoDB service is running locally.

The application uses the following local database connection by default:

```text
mongodb://127.0.0.1:27017/JobApplicationTracker
```

### 3. Start the backend

```bash
cd backend
npm install
node server.js
```

Backend runs at:

`http://localhost:5000`

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | Fetch all applications |
| POST | /api/applications | Add an application |
| PUT | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |

## Validation and Error Handling

- Company name and job role are required.
- Frontend trims company and role inputs.
- Frontend prevents selecting future application dates.
- Application status uses supported values defined in the Mongoose schema.
- Backend APIs return error responses when database operations fail.
- Missing application records return a not-found response for update and delete operations.

**Note:** Backend validation can be improved further, particularly for future dates and whitespace-only values submitted directly through the API.

## Testing Performed

The following operations were manually tested:

- Add a job application.
- View saved applications.
- Edit an existing application.
- Delete an application.
- Submit the form with empty required fields.
- Attempt to select a future application date.

The frontend and backend integration was also reviewed using Code0.

## Limitations

- MongoDB must be running locally.
- User authentication is not implemented.
- Backend validation can be improved.
- Automated test cases have not yet been added.
- The application is not currently deployed online.

## Screenshots

Screenshots of the working application can be added here.

## AI Development Experience – Frigga Code0

Code0 was used to review the project, identify possible improvements and prepare manual testing scenarios.

### Activity 1: Initial Project Code Review

- **Task:** Review the original Job Application Tracker implementation.
- **AI assistance:** Code0 reviewed the frontend and backend and identified missing frontend-backend integration and CRUD functionality.
- **Independent verification:** The source files and API routes were inspected.
- **Outcome:** The identified gaps helped guide subsequent development improvements.

### Activity 2: Updated MERN Project Review

- **Task:** Review the updated frontend-backend integration.
- **AI assistance:** Code0 checked React API calls, MongoDB integration, CRUD routes, validation and error handling.
- **Independent verification:** CRUD operations and frontend validation were manually tested.
- **Outcome:** Code0 confirmed the API wiring and identified further backend validation and error-handling improvements.

### Activity 3: Manual Testing Checklist

- **Task:** Prepare a manual testing checklist for the Job Application Tracker.
- **AI assistance:** Code0 generated test cases covering Add, View, Edit, Delete, required field validation, invalid application status, future dates and backend API error handling.
- **Independent verification:** CRUD operations, empty-field validation and future-date validation were manually tested.
- **Outcome:** A structured testing checklist was created to identify additional scenarios requiring verification.

**Note:** Not all suggested test cases have been executed. Backend edge cases remain part of future improvements.

## Author

Jagruti Hingu