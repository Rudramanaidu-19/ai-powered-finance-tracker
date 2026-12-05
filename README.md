# AI-Powered Finance Tracker

An AI-powered personal finance management application built to help users track income, expenses, budgets, and financial activities in one place.

## 🚀 Features

- **User Authentication:** Secure signup and login with JWT authentication.
- **Dashboard:** View financial summaries and track spending.
- **Transaction Management:** Add, view, update, and delete transactions.
- **Budget Management:** Set budgets and monitor spending.
- **Budget History:** Track previous budget activities.
- **Reports:** Generate financial reports and download them as PDF files.
- **AI Financial Insights:** Get insights and predictions about spending habits.
- **Profile Management:** Manage personal account information.
- **Dark UI:** Modern dark-themed interface.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- Redux Toolkit
- JavaScript
- Tailwind CSS
- CSS

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication
- Bcrypt

### Database
- MongoDB
- Mongoose

### Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## 📁 Project Structure

```text
AI-Powered-Finance-Tracker/
│
├── client/             # React frontend
│   ├── src/
│   └── package.json
│
├── server/             # Node.js backend
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Rudramanaidu-19/ai-powered-finance-tracker.git
```

### 2. Open the Project

```bash
cd ai-powered-finance-tracker
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

Configure your local environment variables in `server/.env` using the variable names required by the backend configuration.

### 4. Start the Backend

```bash
npm run dev
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔐 Security

- JWT-based authentication
- Password hashing using bcrypt
- Protected API routes
- User-specific data access
- Environment variables for sensitive configuration

## 👨‍💻 Author

**Rudramanaidu Kattiri**

GitHub: [Rudramanaidu-19](https://github.com/Rudramanaidu-19)

## 📌 Repository

[AI-Powered Finance Tracker](https://github.com/Rudramanaidu-19/ai-powered-finance-tracker)