# 🚀 Dynamic Task Management Dashboard

A modern and responsive Task Management Dashboard built to help users organize, manage, and track their daily tasks efficiently.

This project provides an interactive dashboard with task management features, real-time statistics, and persistent data storage using SQLite.

## ✨ Features

- **Dashboard Overview:** View total, pending, and completed tasks.
- **Create Tasks:** Add new tasks with title, description, and priority.
- **Edit Tasks:** Update existing task details.
- **Delete Tasks:** Remove tasks when they are no longer needed.
- **Task Status:** Mark tasks as Pending or Completed.
- **Search Functionality:** Search tasks by title or description.
- **Task Filtering:** Filter tasks based on their status.
- **Priority Management:** Organize tasks based on priority.
- **Persistent Storage:** Store task information in an SQLite database.
- **Responsive UI:** Clean and user-friendly interface.

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- SQLite

**Tools**
- Visual Studio Code
- Git
- GitHub
- npm

## 📁 Project Structure

```text
Dynamic-Task-Dashboard/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── database.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/R-charanya/Dynamic-Task-Dashboard.git
```

### 2. Navigate to the Project Folder

```bash
cd Dynamic-Task-Dashboard
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

Open another terminal:

```bash
cd Dynamic-Task-Dashboard/server
npm install
```

## ▶️ How to Run the Project

You need to run the frontend and backend in two separate terminals.

### Terminal 1 – Start Backend

```bash
cd Dynamic-Task-Dashboard/server
npm run dev
```

Backend runs at:

`http://localhost:5000`

### Terminal 2 – Start Frontend

```bash
cd Dynamic-Task-Dashboard/client
npm run dev
```

Frontend runs at:

`http://localhost:5173`

Open the frontend URL in your browser to use the application.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 🗄️ Database

This project uses SQLite to store task information.

The database and tasks table are automatically created when the backend starts.

## 🎯 Project Objective

The main objective of this project is to develop a full-stack task management application that demonstrates frontend development, backend API integration, database operations, and responsive user interface design.

## 👩‍💻 Developer

**Charanya**

B.Tech – Cyber Security

Shri Vishnu Engineering College for Women

## 🔗 GitHub Repository

[Dynamic Task Management Dashboard](https://github.com/R-charanya/Dynamic-Task-Dashboard)

---

⭐ If you find this project useful, feel free to explore the repository!

## 📸 Project Screenshots

### Dashboard Overview

![TaskFlow Dashboard](screenshots/dashboard.webp)

### Task Management

![Task List](screenshots/task-list.webp)
