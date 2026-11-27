# Nexora CRM – AI-Powered Customer Relationship Management

Nexora CRM is a modern, AI-powered Customer Relationship Management (CRM) application built using the MERN stack. It helps businesses manage customer relationships, organize sales leads, track tasks, and improve sales productivity with the power of Google Gemini AI.

The application provides a centralized dashboard to manage sales activities and gain intelligent insights into business performance.

## 🚀 Features

- **User Authentication** – Secure user registration and login using JWT authentication.
- **Lead Management** – Create, update, delete, and manage sales leads.
- **Contact Management** – Organize and manage customer contact information.
- **Task Management** – Create, assign, and track tasks with different priorities and statuses.
- **Notes Management** – Add and manage notes for better customer relationship tracking.
- **AI-Powered Lead Summaries** – Generate intelligent summaries of sales leads using Google Gemini AI.
- **AI Email Drafting** – Generate professional sales email drafts with AI assistance.
- **Sales Insights** – Analyze sales data and get AI-powered business insights.
- **Dashboard Analytics** – Monitor sales activities, lead statistics, and pipeline performance.
- **REST API** – Backend API architecture for frontend and backend communication.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- REST APIs

### AI Integration
- Google Gemini AI
- Google GenAI SDK

### Development Tools
- Git & GitHub
- Postman
- VS Code
- Nodemon

## 📂 Project Structure

```text
Nexora-CRM/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── seed.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Nexora-CRM
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=8000
NODE_ENV=development

CLIENT_URL=http://localhost:5173

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
```

Start backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

Backend API will run on:

```text
http://localhost:8000
```

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | JWT authentication secret |
| JWT_EXPIRES_IN | JWT token expiration |
| CLIENT_URL | Frontend application URL |
| GEMINI_API_KEY | Google Gemini API key |
| GEMINI_MODEL | Gemini AI model name |

**Important:** Never upload your `.env` file or expose API keys and database credentials on GitHub.

## 🤖 AI Capabilities

Nexora CRM integrates Google Gemini AI to help businesses:

- Generate concise lead summaries.
- Draft professional sales emails.
- Analyze sales performance.
- Extract useful insights from lead information.

## 🎯 Project Goal

The goal of Nexora CRM is to simplify customer relationship management by combining modern web technologies with artificial intelligence, helping businesses manage leads efficiently and make better sales decisions.

## 👨‍💻 Developer

**Ahmad Mahmood**

MERN Stack Developer

- GitHub: Add your GitHub profile
- LinkedIn: https://linkedin.com/in/mainahmed/
- Portfolio: https://portfoliomydev.vercel.app

---

⭐ If you find this project useful, consider giving it a star!
