# PrimeProducts 📦
A clean, scalable REST API and React Dashboard for managing inventory. Built as a assignment to showcase secure authentication, role-based access control (RBAC), and good API design.

## 1. Project Overview 📋
This project is an inventory management platform with two roles:
- **User:** Can add, update, and manage their own personal products.
- **Admin:** Has full access to view, edit, and delete any user and any product across the entire system. 

The backend focuses on security and modular route design, while the frontend provides a clean, modern interface to test the APIs smoothly.

## 2. Technology Stack ⚙️
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Security:** JWT (stored in HttpOnly cookies), bcrypt for password hashing
- **Frontend:** React (Vite), Tailwind CSS, Context API, Axios

## 3. Quick Start Guide ⚡

### 1. Environment Setup
Create a `.env` file in the `Backend/` folder. (Note: using hardcoded values here for easy testing!)
```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/primeproducts
JWT_SECRET=secretkey
```

### 2. Run the Backend
```bash
cd Backend
npm install
node index.js
# Runs on http://localhost:4000
```

### 3. Run the Frontend
```bash
cd Frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## 4. API Endpoints 🔗
The backend uses modular routing. Below are the core routes used in this application and who can access them.

| Method | Endpoint | Description | Access Level | 
|:---:|:---|:---|:---|
| `POST` | `/api/v1/auth/register` | Create a new user account | **Public** |
| `POST` | `/api/v1/auth/login` | Login and get a secure cookie | **Public** |
| `POST` | `/api/v1/auth/logout` | Clear the auth cookie | **Protected** |
| `GET` | `/api/v1/user/products` | Get products (Admins get all products) | **Protected** |
| `POST` | `/api/v1/user/add` | Add a new product | **Protected** |
| `PUT` | `/api/v1/user/update/:id` | Update a product | **Protected (Owner/Admin)** |
| `DELETE` | `/api/v1/user/delete/:id` | Delete a product | **Protected (Owner/Admin)** |
| `GET` | `/api/v1/user/admin/users` | View all registered users | **Admin Only** |
| `POST` | `/api/v1/user/admin/register`| Register a new Admin account | **Admin Only** |
| `DELETE`| `/api/v1/user/admin/remove/:id`| Delete a user profile | **Admin Only** |

### 🧪 Testing with Postman
I have included a `postman_collection.json` file in the `Backend/` directory. You can import this file directly into Postman to automatically get all 10 core endpoints perfectly configured with their required payload bodies for immediate execution!

---

## 5. Developed By 👨‍💻
**Hardik Mathur**
- **Email:** hardikmathur11@gmail.com
- **LinkedIn:** [Hardik Mathur](https://www.linkedin.com/in/hardik-mathur-5a80a82ba)
