# Secure Login API

## Assignment
Build a simple authentication API using Node.js, Express, JWT, and bcrypt.

## Features
- User Signup
- User Login
- JWT Authentication
- Protected Route (/auth/me)

## Run
1. Open terminal in this folder  
2. Run - npm install  
3. Run - node server.js  

Server runs on:
http://localhost:2000  

## (Optional envirnoment)
1. Create a .env file in the root folder  
2. Add JWT secret:

## APIs

### Signup
POST /auth/signup
Body:
{
  "name": "Vyomdhip",
  "email": "vyomdhip@example.com",
  "password": "123456"
}

### Login
POST /auth/login
Body:
{
  "email": "vyomdhip@example.com",
  "password": "123456"
}

Response includes JWT token.

### Get Logged-in User
GET /auth/me
Header:
Authorization: Bearer <token>
