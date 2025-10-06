# 🎓Scholar'sHub (Scholarship Management System)

A full-stack **Scholarship Management System** where students can search for suitable universities and scholarships, apply online, and track their application progress. The platform also includes role-based dashboards for **Users, Moderators, and Admins** with different permissions and workflows.

---

## 🚀 Live Links
- **Client Live Site:** [https://scholarshub-hub.web.app](#)
- **Server Live Site:** [https://scholarship-server-chi.vercel.app](#)


---

## 👤 Test Credentials
### Admin
- Email: `admin@gmail.com'

### Moderator
- Email: `moderator@gmail.com`


### User
- Register a new account from the website (default role: `user`)

---

## 🎯 Purpose
This system allows students to:
- Search and filter scholarships
- Apply for scholarships via an online form and payment gateway
- Track their applications, reviews, and feedback

It allows **Admins and Moderators** to:
- Manage scholarships, users, applications, and reviews
- Give feedback and update application statuses
- View analytics in the dashboard

---

## ✨ Key Features

### 🔐 Authentication
- Email/password authentication using **Firebase**
- Social login (Google)
- JWT token-based route protection
- Role-based access (user, moderator, admin)
- Secure credentials via environment variables

### 🏠 Home Page
- Navbar with role-based routes
- Banner with Swiper.js slider
- Top Scholarships section (low fee & recently posted)
- Scholarship cards with essential details
- Extra sections to showcase features

### 📖 Scholarship Features
- Scholarship list with search & filtering
- Scholarship details (private route)
- Reviews carousel
- Apply button → Payment → Application Form

### 💳 Application Process
- Stripe/SSLCommerz payment gateway
- Application form before payment confirmation
- Save applicant details with timestamp
- SweetAlert2 notifications for success/failure

### 👩‍🎓 User Dashboard
- My Profile (basic info, role)
- My Applications (status, feedback, edit/cancel, add review)
- My Reviews (edit/delete reviews with modal)

### 🛠️ Moderator Dashboard
- Manage Scholarships (CRUD with modal editing)
- Manage Reviews (delete inappropriate reviews)
- Manage Applications (status update, feedback, cancel)
- Add Scholarship form (image upload via imgbb)

### 🛡️ Admin Dashboard
- Manage Users (change role: user ↔ moderator ↔ admin, delete user)
- Manage Scholarships (CRUD)
- Manage Applications (filter by date/deadline, update status)
- Manage Reviews
- Analytics Page with charts (Recharts.js)

### 📊 Extra Features
- Sorting & filtering (applied date, deadline, role)
- Pagination on All Scholarships page
- Axios interceptors for secure API requests
- Fully responsive (mobile, tablet, desktop)
- Modern UI with TailwindCSS + DaisyUI

---

## 🛠️ Tech Stack

### Frontend
- React + Vite
- React Router DOM
- Firebase Auth
- Tanstack Query (for all GET requests)
- Axios (with interceptor)
- TailwindCSS + DaisyUI
- SweetAlert2
- Recharts.js
- Swiper.js
- React Hook Form

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT authentication
- CORS enabled for deployment
- Dotenv for environment variables

---


