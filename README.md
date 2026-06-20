# She Can Foundation - MERN Stack NGO Portal

## 🖼️ Application Screenshots

### Hero Section

<img width="1438" height="692" alt="Screenshot 2026-06-20 155701" src="https://github.com/user-attachments/assets/3ec47041-cb14-4981-9559-44effc2a8dbd" />


### Three Pillars Section
<img width="1377" height="693" alt="Screenshot 2026-06-20 155721" src="https://github.com/user-attachments/assets/d2ae67ce-cd6d-49af-b773-6b9fb57e7985" />


### Contact / Support Form
<img width="1332" height="697" alt="Screenshot 2026-06-20 155253" src="https://github.com/user-attachments/assets/31aeafd0-5d46-45d9-8c4e-9d910d1c7b9f" />


---

This repository contains the complete full-stack MERN stack application for the **She Can Foundation**, an Indian NGO focused on women's empowerment, education, and skill development.

## 📂 Project Structure

```text
NGO-website/
├── backend/
│   ├── .env               # Backend environment configurations
│   ├── package.json       # Backend dependencies (Express, Mongoose, CORS, etc.)
│   └── server.js          # Express server with Mongoose schemas & POST endpoint
├── frontend/
│   ├── index.html         # Main HTML page (loads fonts, overrides title)
│   ├── package.json       # React, Vite, and Tailwind v4 dependencies
│   ├── vite.config.js     # React and Tailwind CSS v4 compiler integrations
│   └── src/
│       ├── main.jsx       # React application entry point
│       ├── App.jsx        # App UI, Hero, Initiatives, Contact form & Validations
│       ├── index.css      # Core Tailwind CSS directives
│       ├── App.css        # Emptied styles
│       └── assets/
│           └── hero_illustration.png # Custom generated hero graphic
└── README.md              # Instructions & start scripts (this file)
```

---

## 📦 Dependencies

### Backend Dependencies (`backend/package.json`)
```json
"dependencies": {
  "cors": "^2.8.5",
  "dotenv": "^16.4.5",
  "express": "^4.19.2",
  "mongoose": "^8.4.1"
},
"devDependencies": {
  "nodemon": "^3.1.2"
}
```

### Frontend Dependencies (`frontend/package.json`)
```json
"dependencies": {
  "react": "^19.2.6",
  "react-dom": "^19.2.6"
},
"devDependencies": {
  "@tailwindcss/vite": "^4.0.0",
  "tailwindcss": "^4.0.0",
  "vite": "^8.0.12"
}
```

---

## 🚀 Running the Application Locally

Follow these steps to run the backend and frontend dev servers.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed and a local MongoDB instance running at `mongodb://127.0.0.1:27017` (or edit `backend/.env` to configure an Atlas connection).

### Step 1: Start the Backend Server
Open a terminal in the root of the project, navigate to `/backend`, and run:
```bash
cd backend
npm install
npm run dev
```
*Note: Nodemon is configured to run the server on port `5000` with hot-reload. The server will run at `http://localhost:5000`.*

### Step 2: Start the Frontend App
Open a separate terminal window/tab, navigate to `/frontend`, and run:
```bash
cd frontend
npm install
npm run dev
```
*Note: Vite will spin up the React application dev server. By default, it will be accessible at `http://localhost:5173` (or the next available port).*

---

## 📝 Contact Form & Validation Details

### Client-side Validation (in `frontend/src/App.jsx`)
- Checks if `Name`, `Email`, and `Message` are empty.
- Performs regex validation on the email structure (e.g. `user@domain.com`).
- Displays helper feedback indicators below fields if invalid.
- On successful API response from the backend, clears form data and shows exactly: `"Form Submitted Successfully"`.

### Backend Validation (in `backend/server.js`)
- Checks for empty name, email, and message payloads.
- Validates the email format using regex patterns.
- Saves valid submissions to the MongoDB `Submission` collection (with name, email, message, and `createdAt` timestamp).
- Responds with an HTTP status code `200` to indicate success.
