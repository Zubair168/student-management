# Student Management System API

## Project Description
This project is a high-performance REST API built using **Node.js, Express.js, MongoDB, and Mongoose** for performing standard **CRUD (Create, Read, Update, Delete)** operations on student records.

Additionally, to assist with development and testing, this backend serves a **gorgeous interactive developer playground** on the root path `/` which connects to the live API endpoints, facilitating effortless testing and submission screenshot generation without any separate clients needed!

---

## Technologies Used
- **Node.js** — Runtime environment
- **Express.js** — Fast, unopinionated, minimalist web framework
- **MongoDB** — NoSQL Document Database
- **Mongoose** — Elegant MongoDB Object Modeling for Node.js
- **Dotenv** — Zero-dependency module that loads environment variables
- **Nodemon** — Monitored node development server

---

## Installation & Setup

1. **Move into the project folder**:
   ```bash
   cd StudentManagement
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Verify/Configure your Environment Variables (`.env`)**:
   Ensure you have a `.env` file in the root directory (one has been pre-configured for you):
   ```env
   MONGO_URI=mongodb://localhost:27017/studentDB
   PORT=5000
   ```

4. **Run the server**:
   - In Development Mode (with hot-reloading using Nodemon):
     ```bash
     npm run dev
     ```
   - In Production Mode:
     ```bash
     npm start
     ```

5. **Server Base URL**:
   ```text
   http://localhost:5000
   ```

---

## API Endpoints

The API is strictly backend-only, structured around the student resource:

| Method | Endpoint | Description | Status Code | Expected Payload |
| :--- | :--- | :--- | :---: | :--- |
| **POST** | `/items` | Create a new student record | `201 Created` | `{ "name": "...", "email": "...", "age": 21, "department": "..." }` |
| **GET** | `/items` | Fetch all student records | `200 OK` | *(None)* |
| **GET** | `/items/:id` | Fetch one student by MongoDB ID | `200 OK` | *(None)* |
| **PUT** | `/items/:id` | Update an existing student | `200 OK` | `{ "department": "Software Engineering" }` *(any fields)* |
| **DELETE** | `/items/:id` | Delete a student by ID | `200 OK` | *(None)* |

---

## Developer Playground & Testing Client

Serving on the root URL (`http://localhost:5000/`) is a premium dark-mode **API Tester Page**. 

### How to use it:
1. Fire up the server with `npm run dev`.
2. Open `http://localhost:5000` in your web browser.
3. Select any operation card from the **API Endpoints** list.
4. Click **Send Request** to execute live CRUD operations against your local MongoDB database.
5. You can take your **5 required assignment screenshots** directly from this beautiful visual client (which displays request details, status codes like `201 Created` / `200 OK`, and colored JSON formatted outputs), or copy the payload response and use it inside Postman!
