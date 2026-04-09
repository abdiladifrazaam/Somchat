# 💬 Somchat – Real-Time Chat Application

Somchat is a modern, full-stack real-time chat application designed to provide seamless communication between users. It supports authentication, real-time messaging, and a clean, responsive user interface.

---

## 🚀 Features

* 🔐 User Authentication (Login & Register)
* 💬 Real-time Messaging
* 🟢 Online/Offline Status (optional if implemented)
* ✍️ Typing Indicators (optional)
* 📦 Message Storage with Database
* 🎨 Responsive and Clean UI
* 🔗 RESTful API Integration

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router
* Axios / Fetch API
* CSS / Tailwind (customize based on what you used)

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL

### Other Tools

* Git & GitHub
* Postman (for API testing)

---

## 📂 Project Structure

```
somchat/
│
├── client/          # Frontend (React)
│   ├── src/
│   └── public/
│
├── server/          # Backend (Node/Express)
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   └── config/
│
├── database/        # SQL files / schemas
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/your-username/somchat.git
cd somchat
```

---

### 2. Setup Backend

```
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_secret_key
```

Run the backend:

```
npm run dev
```

---

### 3. Setup Frontend

```
cd client
npm install
npm start
```

---

## 🔌 API Endpoints (Example)

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register user |
| POST   | /api/auth/login    | Login user    |
| GET    | /api/messages      | Get messages  |
| POST   | /api/messages      | Send message  |

---

## 📸 Screenshots

*Add screenshots of your UI here*

---

## 🌍 Deployment

You can deploy the project using:

* Frontend: Vercel / Netlify
* Backend: Render / Railway
* Database: PostgreSQL (Supabase / Neon)

---

## 🔒 Environment Variables

Make sure to keep your environment variables secure and never expose them publicly.

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repo and submit a pull request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Abdiladif (Developer Abdiladif)**
Full Stack Developer

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!

---
