# NRI University Library API Documentation

This API provides endpoints for user authentication, dashboard access, and book management (CRUD operations) with role-based access control.

## Table of Contents
1. [Base URL](#base-url)
2. [Authentication & Authorization](#authentication--authorization)
3. [User Endpoints (Auth)](#user-endpoints-auth)
4. [Dashboard Endpoints](#dashboard-endpoints)
5. [Book Endpoints (CRUD)](#book-endpoints-crud)

---

## Base URL
The API runs locally by default at:
```
http://localhost:5001
```

---

## Authentication & Authorization
All secured endpoints require a JSON Web Token (JWT) sent in the HTTP `Authorization` header.

### Authorization Header Format
```http
Authorization: Bearer <your_jwt_token>
```

### Roles
- **student**: Standard role assigned to newly registered users. Has read-only permissions for Books.
- **admin**: Administrative role. Has write/modify permissions for Books.

---

## User Endpoints (Auth)

### 1. Register User
Creates a new user account (defaults to `student` role).

- **Route:** `POST /api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@nri.edu",
    "password": "password123"
  }
  ```
- **Responses:**
  - **`201 Created`**: Registration successful.
    ```json
    {
      "message": "User registered successfully"
    }
    ```
  - **`400 Bad Request`**: Missing required fields or validation error.
    ```json
    {
      "message": "Please provide name, email, and password"
    }
    ```
  - **`500 Internal Server Error`**: Registration failed.
    ```json
    {
      "message": "User registration failed",
      "error": "<error_message>"
    }
    ```

---

### 2. Login User
Authenticates a user and returns a JWT token containing their `id` and `role`.

- **Route:** `POST /api/auth/login`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "email": "jane@nri.edu",
    "password": "password123"
  }
  ```
- **Responses:**
  - **`200 OK`**: Login successful.
    ```json
    {
      "user": {
        "id": 1,
        "name": "Jane Doe",
        "email": "jane@nri.edu",
        "role": "student",
        "created_at": "2026-08-04T12:00:00.000Z"
      },
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
    ```
  - **`400 Bad Request`**: Missing email or password.
    ```json
    {
      "message": "Please provide email and password"
    }
    ```
  - **`500 Internal Server Error`**: Invalid credentials or server failure.
    ```json
    {
      "message": "User login failed",
      "error": "User not found"
    }
    ```

---

## Dashboard Endpoints

### 1. Access Dashboard
Retrieves authenticated user context.

- **Route:** `GET /api/dashboard`
- **Headers:** 
  - `Authorization: Bearer <token>`
- **Responses:**
  - **`200 OK`**: Access granted.
    ```json
    {
      "message": "Welcome to the dashboard",
      "user": {
        "id": 1,
        "role": "student",
        "iat": 1785842100,
        "exp": 1785845700
      }
    }
    ```
  - **`401 Unauthorized`**: Missing token.
    ```json
    {
      "message": "No token provided"
    }
    ```
  - **`403 Forbidden`**: Invalid or expired token.
    ```json
    {
      "message": "Failed to authenticate token"
    }
    ```

---

## Book Endpoints (CRUD)

### 1. Get All Books
Retrieves a list of all books in the system.

- **Route:** `GET /api/books`
- **Headers:** 
  - `Authorization: Bearer <token>` (Any role)
- **Responses:**
  - **`200 OK`**: Returns array of books ordered by newest first.
    ```json
    [
      {
        "id": 2,
        "title": "Clean Code",
        "author": "Robert C. Martin",
        "isbn": "978-0132350884",
        "published_year": 2008,
        "available_copies": 3,
        "created_at": "2026-08-04T13:17:00.000Z"
      },
      {
        "id": 1,
        "title": "Intro to Node.js",
        "author": "John Doe",
        "isbn": "978-1234567890",
        "published_year": 2024,
        "available_copies": 5,
        "created_at": "2026-08-04T13:15:00.000Z"
      }
    ]
    ```

---

### 2. Get Book by ID
Retrieves details of a single book.

- **Route:** `GET /api/books/:id`
- **Headers:** 
  - `Authorization: Bearer <token>` (Any role)
- **Path Parameters:**
  - `id`: The integer ID of the book.
- **Responses:**
  - **`200 OK`**: Book found.
    ```json
    {
      "id": 1,
      "title": "Intro to Node.js",
      "author": "John Doe",
      "isbn": "978-1234567890",
      "published_year": 2024,
      "available_copies": 5,
      "created_at": "2026-08-04T13:15:00.000Z"
    }
    ```
  - **`404 Not Found`**: Book with specified ID does not exist.
    ```json
    {
      "message": "Book not found"
    }
    ```

---

### 3. Create Book
Adds a new book to the library.

- **Route:** `POST /api/books`
- **Headers:** 
  - `Authorization: Bearer <token>` (Role: `admin` only)
  - `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "title": "Design Patterns",
    "author": "Erich Gamma",
    "isbn": "978-0201633610",
    "published_year": 1994,
    "available_copies": 2
  }
  ```
- **Responses:**
  - **`201 Created`**: Book successfully added.
    ```json
    {
      "message": "Book created successfully",
      "book": {
        "id": 3,
        "title": "Design Patterns",
        "author": "Erich Gamma",
        "isbn": "978-0201633610",
        "published_year": 1994,
        "available_copies": 2
      }
    }
    ```
  - **`400 Bad Request`**: Missing required parameters (`title`, `author`, `isbn`) or unique ISBN constraint violated.
    ```json
    {
      "message": "A book with this ISBN already exists"
    }
    ```
  - **`403 Forbidden`**: User is not authorized to create books (not an admin).
    ```json
    {
      "message": "Forbidden"
    }
    ```

---

### 4. Update Book
Updates an existing book's details.

- **Route:** `PUT /api/books/:id`
- **Headers:** 
  - `Authorization: Bearer <token>` (Role: `admin` only)
  - `Content-Type: application/json`
- **Path Parameters:**
  - `id`: The integer ID of the book to update.
- **Request Body:**
  ```json
  {
    "title": "Design Patterns (Expanded Edition)",
    "author": "Erich Gamma",
    "isbn": "978-0201633610",
    "published_year": 1994,
    "available_copies": 4
  }
  ```
- **Responses:**
  - **`200 OK`**: Book updated successfully.
    ```json
    {
      "message": "Book updated successfully"
    }
    ```
  - **`400 Bad Request`**: Missing required parameters (`title`, `author`, `isbn`) or ISBN conflict.
    ```json
    {
      "message": "A book with this ISBN already exists"
    }
    ```
  - **`404 Not Found`**: Book with specified ID does not exist or no changes were made.
    ```json
    {
      "message": "Book not found or no changes made"
    }
    ```
  - **`403 Forbidden`**: User is not authorized to modify books (not an admin).
    ```json
    {
      "message": "Forbidden"
    }
    ```

---

### 5. Delete Book
Deletes a book from the library.

- **Route:** `DELETE /api/books/:id`
- **Headers:** 
  - `Authorization: Bearer <token>` (Role: `admin` only)
- **Path Parameters:**
  - `id`: The integer ID of the book to delete.
- **Responses:**
  - **`200 OK`**: Book deleted successfully.
    ```json
    {
      "message": "Book deleted successfully"
    }
    ```
  - **`404 Not Found`**: Book with specified ID does not exist.
    ```json
    {
      "message": "Book not found"
    }
    ```
  - **`403 Forbidden`**: User is not authorized to delete books (not an admin).
    ```json
    {
      "message": "Forbidden"
    }
    ```
