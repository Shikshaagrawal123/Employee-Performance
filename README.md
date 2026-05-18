# 🧠 AI-Based Employee Performance Analytics & Recommendation System

A full-stack MERN application that uses OpenAI to analyze employee performance data and generate AI-powered promotion recommendations, training suggestions, and career feedback.

---

## 🚀 Features

- 🔐 **JWT Authentication** — Secure signup/login with bcrypt password hashing
- 👥 **Employee Management** — Full CRUD: Add, View, Search, Edit, Delete employees
- 🔍 **Search & Filter** — Search by name/skill, filter by department and score range
- 🤖 **AI Recommendations** — OpenAI GPT analyzes each employee and generates:
  - Promotion recommendation
  - Performance ranking
  - Training suggestions
  - Personalized feedback
- 📊 **Analytics Dashboard** — Live stats: total employees, avg score, top performers
- 📱 **Responsive UI** — Works on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18 + Vite + Tailwind CSS      |
| Routing    | React Router DOM v6                 |
| HTTP       | Axios                               |
| Backend    | Node.js + Express.js                |
| Database   | MongoDB Atlas + Mongoose            |
| Auth       | JWT + bcryptjs                      |
| AI         | OpenAI API (GPT-3.5-turbo)          |
| Deployment | Render.com                          |

---

## 📁 Project Structure

```
employee-performance-ai-system/
│
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable components (Layout, UI, ProtectedRoute)
│   │   ├── context/          # AuthContext (global auth state)
│   │   ├── pages/            # All page components (.jsx)
│   │   └── utils/            # Axios API instance
│   ├── .env                  # VITE_API_URL
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── controllers/          # authController, employeeController, aiController
│   ├── routes/               # authRoutes, employeeRoutes, aiRoutes
│   ├── middleware/           # authMiddleware, errorHandler, validators
│   ├── models/               # User.js, Employee.js
│   ├── config/               # db.js
│   ├── .env                  # All backend secrets
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## ⚙️ LOCAL SETUP — STEP BY STEP

### STEP 1: Install Node.js
Download Node.js v18+ from https://nodejs.org/
Verify: `node -v` and `npm -v`

---

### STEP 2: Download / Clone the Project
```bash
# If using Git:
git clone https://github.com/YOUR_USERNAME/employee-performance-ai-system.git
cd employee-performance-ai-system

# OR extract the ZIP file and open terminal in the folder
```

---

### STEP 3: Setup Backend

```bash
# Go to backend folder
cd backend

# Install all packages
npm install

# Create .env file (or edit the existing one)
# Open backend/.env and fill in your values:
```

Edit `backend/.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/employee_performance_db
JWT_SECRET=mysupersecretkey123456789abcdefghij
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxx
PORT=5000
NODE_ENV=development
```

---

### STEP 4: Setup Frontend

```bash
# Go to frontend folder (from root)
cd frontend

# Install all packages
npm install

# Edit frontend/.env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

---

### STEP 5: Setup MongoDB Atlas

1. Go to https://cloud.mongodb.com
2. Create a free account → Create a free cluster (M0)
3. Click **Database Access** → Add New Database User
   - Username: `adminuser`, Password: `mypassword123`
   - Role: Atlas admin
4. Click **Network Access** → Add IP Address → **Allow Access from Anywhere** (0.0.0.0/0)
5. Click **Connect** → **Connect your application**
6. Copy the connection string — it looks like:
   `mongodb+srv://adminuser:mypassword123@cluster0.abc12.mongodb.net/`
7. Replace `<password>` with your actual password and paste into `backend/.env` as `MONGODB_URI`
   Add the database name: `...mongodb.net/employee_performance_db?retryWrites=true&w=majority`

---

### STEP 6: Get OpenAI API Key

1. Go to https://platform.openai.com
2. Sign in → Click on your profile → **API Keys**
3. Click **Create new secret key** → Copy it
4. Paste into `backend/.env` as `OPENAI_API_KEY=sk-...`
5. ⚠️ Make sure your OpenAI account has billing set up (add a card at platform.openai.com/billing)

---

### STEP 7: Run Backend

```bash
# In the backend/ folder
npm run dev
```
✅ You should see:
```
🚀 Server running on port 5000
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
```

---

### STEP 8: Run Frontend

```bash
# In a NEW terminal, in the frontend/ folder
npm run dev
```
✅ You should see:
```
  VITE v5.x  ready in 300ms
  ➜  Local:   http://localhost:5173/
```

---

### STEP 9: Open Website

Open your browser and go to: **http://localhost:5173**

1. Click **Sign Up** to create your first account
2. Log in
3. Go to **Add Employee** and create some employees
4. Go to **AI Insights** and click **Generate AI Recommendation**

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/signup | Register new user | No |
| POST | /api/auth/login | Login user | No |
| GET | /api/auth/me | Get current user | Yes |

### Employees
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/employees | Create employee | Yes |
| GET | /api/employees | Get all employees | Yes |
| GET | /api/employees/search | Search employees | Yes |
| GET | /api/employees/:id | Get single employee | Yes |
| PUT | /api/employees/:id | Update employee | Yes |
| DELETE | /api/employees/:id | Delete employee | Yes |

### AI
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/ai/recommend | Generate AI recommendation | Yes |
| GET | /api/ai/recommend/:id | Get saved recommendation | Yes |

---

## 🧪 Testing with Postman

**Import base URL:** `http://localhost:5000/api`

**1. Signup:**
```json
POST /api/auth/signup
{
  "name": "Test Admin",
  "email": "admin@test.com",
  "password": "test123"
}
```

**2. Login (copy the token from response):**
```json
POST /api/auth/login
{
  "email": "admin@test.com",
  "password": "test123"
}
```

**3. Add Employee (set Authorization: Bearer <token>):**
```json
POST /api/employees
{
  "name": "Alice Johnson",
  "email": "alice@company.com",
  "department": "Engineering",
  "skills": ["React", "Node.js", "MongoDB"],
  "performanceScore": 88,
  "yearsOfExperience": 5,
  "position": "Senior Developer"
}
```

**4. Generate AI Recommendation:**
```json
POST /api/ai/recommend
{
  "employeeId": "<employee_id_from_previous_response>"
}
```

---

## 🚀 GITHUB UPLOAD GUIDE

### Create GitHub Repository
1. Go to https://github.com → Click **New** repository
2. Name: `employee-performance-ai-system`
3. Select **Public** or **Private**
4. Do NOT initialize with README (you already have one)
5. Click **Create repository**

### Push Project to GitHub
```bash
# In the ROOT project folder (employee-performance-ai-system/)
git init
git add .
git commit -m "Initial commit: MERN AI Employee Performance System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/employee-performance-ai-system.git
git push -u origin main
```

### Push Future Changes
```bash
git add .
git commit -m "Your change description"
git push
```

---

## ☁️ RENDER DEPLOYMENT GUIDE

### Part 1: Deploy Backend

1. Go to https://render.com → Sign up with GitHub
2. Click **New** → **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Name:** `employee-ai-backend`
   - **Root Directory:** `backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Click **Advanced** → **Add Environment Variables:**
   ```
   MONGODB_URI = mongodb+srv://...your atlas URI...
   JWT_SECRET  = your_secret_key_here
   OPENAI_API_KEY = sk-your-key-here
   PORT = 5000
   NODE_ENV = production
   ```
6. Click **Create Web Service**
7. Wait for deployment. Note your backend URL: `https://employee-ai-backend.onrender.com`

---

### Part 2: Deploy Frontend

1. **FIRST:** Update `frontend/.env` with your deployed backend URL:
   ```env
   VITE_API_URL=https://employee-ai-backend.onrender.com/api
   ```
2. Commit and push this change:
   ```bash
   git add .
   git commit -m "Update API URL for production"
   git push
   ```
3. Go to Render → **New** → **Static Site**
4. Connect the same repository
5. Configure:
   - **Name:** `employee-ai-frontend`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
6. Click **Advanced** → **Add Environment Variable:**
   ```
   VITE_API_URL = https://employee-ai-backend.onrender.com/api
   ```
7. Click **Create Static Site**

---

### ⚠️ Important Deployment Notes

- If you change the backend URL, update `VITE_API_URL` and **redeploy the frontend**
- Backend CORS already allows all origins — update for production security
- Free Render instances spin down after 15 mins of inactivity (first request may be slow)
- MongoDB Atlas free tier (M0) is sufficient for this project

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| `MongoDB connection failed` | Check MONGODB_URI in backend/.env, ensure IP whitelist allows 0.0.0.0/0 |
| `Invalid token` | Token expired — log out and log in again |
| `OpenAI quota exceeded` | Add billing at platform.openai.com/billing |
| `CORS error` | Check VITE_API_URL in frontend/.env matches backend port |
| `npm install fails` | Delete node_modules and package-lock.json, run npm install again |
| `Port already in use` | Change PORT in backend/.env or kill the process using the port |

---

## 📋 Environment Variables Reference

### Backend (`backend/.env`)
| Variable | Description | Example |
|----------|-------------|---------|
| MONGODB_URI | MongoDB Atlas connection string | `mongodb+srv://...` |
| JWT_SECRET | Secret key for JWT tokens | Any long random string |
| OPENAI_API_KEY | OpenAI API key | `sk-...` |
| PORT | Backend server port | `5000` |
| NODE_ENV | Environment | `development` or `production` |

### Frontend (`frontend/.env`)
| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_URL | Backend API base URL | `http://localhost:5000/api` |
