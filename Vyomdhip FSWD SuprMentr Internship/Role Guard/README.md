# Role Guard 

## Assignment
Add admin/user roles and restrict certain routes.

## Features
- User Signup (with role: user/admin)
- User Login
- JWT Authentication
- Role-based Authorization
- Protected Routes

## Run
1. Open terminal in this folder  
2. Run - npm install  
3. Run - node server.js  

Server runs on:
http://localhost:2000  

## (Optinal envirnoment)
1. Create a .env file  
2. Add JWT secret:

## APIs

### Signup
POST /auth/signup
Body:
{
  "name": "Vyomdhip",
  "email": "vyomdhip@example.com",
  "password": "123456",
  "role": "admin"
}

### Login
POST /auth/login
Body:
{
  "email": "vyomdhip@example.com",
  "password": "123456"
}

### Profile
GET /auth/me
Authorization: Bearer <token>

### Admin Only
GET /admin/users
Authorization: Bearer <admin_token>

### User/Admin
GET /user/dashboard
Authorization: Bearer <token>
