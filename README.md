# 🧢 BuyHat - Premium E-commerce Platform

BuyHat is a high-end, full-stack e-commerce marketplace built with the MERN stack (MongoDB, Express, React, Node.js). It features a sleek, Apple-inspired aesthetic with glassmorphism touches, smooth animations, and a robust feature set for both customers and administrators.

---

This is the frontend portion of the BuyHat e-commerce platform, built with React and Vite.

## Quick Start
1. `npm install`
2. `npm run dev`


---

## 🚀 Features

### 👤 Customer Features
- **Modern Authentication**: Secure login and registration powered by **Firebase Auth** (supports social logins).
- **Premium UI/UX**: Responsive design using **Tailwind CSS v4** and smooth micro-animations with **Framer Motion**.
- **Dynamic Product Gallery**: Multi-image support with interactive toggles and high-quality visuals.
- **Advanced Filtering**: Search and filter products by category, price, and rating.
- **Wishlist & Cart**: Persistent shopping cart and wishlist functionality.
- **Secure Payments**: Integrated with **SSLCommerz** for safe and reliable transactions.
- **Order Tracking**: View order history and real-time status updates.

### 🛠️ Admin Features
- **Dynamic Dashboard**: Real-time sales analytics and platform statistics.
- **Product Management**: Full CRUD functionality with **Cloudinary** integration for multi-image uploads.
- **Order Moderation**: Manage customer orders, update delivery statuses, and track fulfillment.
- **User Management**: View and moderate registered users and update roles.
- **Data Seeding**: Built-in script to prepopulate the database with premium sample data.

---

## 💻 Tech Stack

- **Frontend**: 
  - [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
  - [Tailwind CSS v4](https://tailwindcss.com/)
  - [Framer Motion](https://www.framer.com/motion/)
  - [Lucide React](https://lucide.dev/) (Icons)
  - [Firebase Auth](https://firebase.google.com/docs/auth)
- **Backend**:
  - [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
  - [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/)
  - [Cloudinary](https://cloudinary.com/) (Image Hosting)
  - [Multer](https://github.com/expressjs/multer) (File Uploads)
  - [SSLCommerz](https://www.sslcommerz.com/) (Payment Gateway)

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- Firebase Project
- Cloudinary Account
- SSLCommerz Account (Sandbox/Live)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/buyhat.git
cd buyhat
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_uri
FIREBASE_ADMIN_CERT=your_firebase_cert_json
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
STORE_ID=your_sslcommerz_store_id
STORE_PASSWD=your_sslcommerz_store_password
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```
Create a `.env.local` file in the `client` directory:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_SERVER_URL=http://localhost:5000
```

---

## 📜 Available Scripts

### Root Directory
- `npm run seed`: (Run from server) Populates the database with initial products and an admin user.

### Backend (`/server`)
- `npm start`: Runs the production server.
- `node index.js`: Runs the server (development).
- `node seed.js`: Seeds the database.

### Frontend (`/client`)
- `npm run dev`: Starts the Vite development server.
- `npm run build`: Compiles the application for production.

---

## 📸 Screenshots
*(Add your screenshots here)*

---

## 📄 License
This project is licensed under the ISC License.
