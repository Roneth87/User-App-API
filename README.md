# 🔐 User Authentication & Management System

A web-based User Authentication and Management Application developed using HTML, CSS, and JavaScript. This project integrates with a REST API to handle user registration, login authentication, and user data management.

## 📌 Project Overview

The User Authentication & Management System allows users to create accounts, log in using their credentials, and access a dashboard displaying registered user information.

The application communicates with a REST API to perform authentication and retrieve user data. It also uses token-based authentication to authorize protected API requests.

## ✨ Features

- **User Registration** – Create new user accounts with name, email, and password.
- **User Login** – Authenticate users using email and password.
- **API Integration** – Communicate with REST API endpoints using JavaScript Fetch API.
- **Token-Based Authentication** – Store and use access tokens for authorized requests.
- **User Dashboard** – Display user information after successful login.
- **View All Users** – Retrieve and display registered users in a table.
- **Logout Functionality** – Clear authentication data and return to the login screen.
- **Error Handling** – Handle API errors and invalid user inputs.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- REST API
- Fetch API
- JSON
- Session Storage
- JWT / Bearer Token Authentication

## 📂 Project Structure

```text
User-App-API/
│
├── index.html
├── style.css
├── app.js
│
└── README.md
```

## ⚙️ How It Works

### 1. User Registration
Users can create a new account by providing their full name, email address, and password.

### 2. User Login
Registered users can log in using their email and password. The application sends authentication details to the API.

### 3. Token Authentication
After successful authentication, the application receives an access token and stores it in Session Storage.

### 4. Dashboard
After login, users can access the dashboard and view registered user details retrieved from the API.

### 5. Logout
Users can log out of the application, which clears the stored session data.

## 🔗 API Integration

This project uses the User App REST API.

**Base API URL:**
```text
https://api.freeprojectapi.com/api/UserApp
```

| Method | Endpoint | Description |
|---|---|---|
| POST | /CreateNewUser | Register a new user |
| POST | /login | Authenticate a user |
| GET | /GetAllUsers | Retrieve all users |

## 🚀 Getting Started

1. Clone this repository:

```bash
git clone https://github.com/Roneth87/User-App-API.git
```

2. Open the project folder.

3. Open `index.html` in your browser.

4. Register a new account or log in with an existing account.

5. Explore the user dashboard.

## 🎯 Learning Objectives

Through this project, I gained practical experience in:

- Working with REST APIs.
- Using JavaScript Fetch API.
- Handling asynchronous operations with Async/Await.
- Implementing user registration and login functionality.
- Understanding token-based authentication.
- Managing browser session data.
- Handling JSON responses and API errors.

