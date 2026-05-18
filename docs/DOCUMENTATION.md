# Project Documentation

## AI-Based Employee Performance Analytics & Recommendation System

---

### 1. Introduction

This system is a full-stack MERN web application designed to analyze employee performance data using artificial intelligence. 
It provides HR managers and team leads with AI-powered insights including promotion recommendations, performance rankings, 
training suggestions, and personalized feedback for each employee.

---

### 2. Objectives

- Build a secure, authenticated web application using the MERN stack
- Implement complete CRUD operations for employee management
- Integrate OpenAI API to generate meaningful HR recommendations
- Provide a clean, responsive dashboard for workforce analytics
- Deploy the application to production on Render

---

### 3. Features

**Authentication:**
- User registration with email and password
- JWT-based secure login
- bcrypt password hashing
- Protected routes

**Employee Management:**
- Add employees with: name, email, department, skills, performance score, experience
- View all employees in a searchable, filterable table
- Edit employee details
- Delete employees (soft delete)

**AI Recommendations (OpenAI GPT-3.5-turbo):**
- Promotion recommendation
- Performance ranking (Top Performer / Good / Average / Needs Improvement)
- Training suggestions (3 personalized suggestions per employee)
- AI-generated feedback

**Dashboard Analytics:**
- Total employee count
- Average performance score
- Top performers count
- Department breakdown chart
- Top 5 performers list

---

### 4. API Documentation

See README.md for complete API endpoint documentation and Postman testing guide.

---

### 5. Database Schema

**User Collection:**
```
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin/manager/viewer),
  timestamps: true
}
```

**Employee Collection:**
```
{
  name: String,
  email: String (unique),
  department: String (enum),
  skills: [String],
  performanceScore: Number (0-100),
  yearsOfExperience: Number,
  position: String,
  aiRecommendation: Object,
  isActive: Boolean,
  createdBy: ObjectId (ref: User),
  timestamps: true
}
```

---

### 6. Screenshots

[Add screenshots of the following after running the project:]

1. Login Page
2. Signup Page
3. Dashboard with statistics
4. Employee List with search filters
5. Add Employee Form
6. AI Recommendation output
7. MongoDB Atlas — collections view
8. Render deployment — backend service
9. Render deployment — frontend static site
10. Postman API testing screenshots

---

### 7. Deployment

See README.md → Render Deployment Guide for step-by-step instructions.

---

### 8. Conclusion

This project demonstrates a complete, production-ready MERN stack application with:
- Secure authentication using industry-standard JWT + bcrypt
- RESTful API architecture with proper error handling
- AI integration using OpenAI's GPT model
- Clean, responsive UI built with React and Tailwind CSS
- Cloud deployment on Render with MongoDB Atlas
