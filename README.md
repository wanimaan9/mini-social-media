# 🚀 Mini Social Media Application

A full-stack social media web application built with the MERN stack (MongoDB, Express, React, Node.js). This project was carefully architected to fulfill the core objectives of the **3W Full-Stack Internship Assignment**.

## 🌟 Key Features
* **Robust Security**: Secure user signup and login architecture utilizing `bcryptjs` for comprehensive password hashing and `jsonwebtoken` (JWT) to secure API routes. 
* **Dynamic Feed System**: A completely modular React frontend allowing users to author global posts featuring both text and image URLs.
* **Interactive Engagement**: Real-time post interactions including a like toggle system and real-time user-attributed commenting.
* **Modern UI Design**: Fully custom Vanilla CSS styling (Tailwind CSS was strictly avoided to fulfill bonus assignment guidelines) bringing a modern, card-based interface referencing TaskPlanet principles. 

## 🛠️ Technology Stack
* **Frontend**: React.js, Vite, Axios
* **Backend**: Node.js, Express.js
* **Database**: MongoDB Atlas, Mongoose
* **Authentication**: JWT, bcryptjs

## ⚙️ How to Run Locally

### 1. Clone the Repository
```bash
git clone https://github.com/wanimaan9/mini-social-media.git
cd mini-social-media
```

### 2. Backend Configuration
```bash
cd backend
npm install
```
Create a `.env` file inside the `backend/` folder and insert your credentials:
```env
PORT=5000
MONGO_URI=mongodb://your_database_string
JWT_SECRET=your_super_secret_jwt_key
```
Start the backend server:
```bash
npm start
```

### 3. Frontend Configuration
Open a newly split terminal.
```bash
cd frontend
npm install
```
Start the Vite development server:
```bash
npm run dev
```
