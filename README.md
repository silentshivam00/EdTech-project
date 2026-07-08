# 📚 EdTech Website

## 👥 Team Members
- Shivam Verma
- Shikhar Kumar Chaudhary

## 📝 Project Description
This EdTech platform is designed to enhance the online learning experience by allowing students to explore, enroll in, and manage courses seamlessly. It features both student and mentor/admin dashboards, offering a full-fledged learning management system with interactive features for efficient content delivery and student engagement.

## 🚀 Main Features
- 🔐 **User Authentication** (Signup/Login)
- 🎓 **Course Browsing & Filtering**
- 📹 **Sample Video Previews**
- 📅 **Demo Session Booking**
- 💬 **AI Chat Assistant for Query Resolution**
- 🛒 **Course Cart & Payment Gateway Integration**
- 🔔 **Notification System**
- 👤 **Student Profile Management**
- 🛠️ **Mentor/Admin Dashboard** (Add/edit/delete courses)

## 🛠️ Tech Stack & Concepts Used
- **Frontend:** React.js, CSS3, React Router DOM
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (using Mongoose ODM)
- **Authentication:** JWT (JSON Web Tokens), bcrypt password hashing
- **AI Integration:** OpenAI API (Chat Assistant)
- **State Management:** React Context API
- **Version Control:** Git & GitHub

## 💡 Thought Behind the Project
The project was envisioned to address the growing need for personalized and accessible online education. Our goal was to create a user-centric platform that empowers both students and educators by streamlining the course discovery, enrollment, and management process—making learning more interactive, flexible, and efficient.

## 💻 Instructions for Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/shikhar61-cpp/EdTech.git
   cd EdTech
   ```

2. **Setup environment variables**
   - Create a `.env` file inside the `server/` folder:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET_KEY=your_jwt_secret
   OPENAI_API_KEY=your_openai_api_key
   ```

3. **Install dependencies for server and client**
   ```bash
   # For server
   cd server
   npm install

   # For client
   cd ../client
   npm install
   ```

4. **Run the application**
   ```bash
   # Start backend (from server/ folder)
   cd server
   node index.js

   # Start frontend (from client/ folder)
   cd ../client
   npm run dev
   ```

5. **Open your browser**
   ```
   Frontend: http://localhost:5173
   Backend:  http://localhost:5000
   ```
