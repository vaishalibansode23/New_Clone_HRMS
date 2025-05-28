# Admin API Documentation

## POST /api/admin/signup

### Description
This endpoint is used to register a new admin user in the system. Before creating a new admin, the endpoint checks if an admin with the provided email already exists. If so, it returns a conflict error. Otherwise, it hashes the password and creates the admin record.

### Request

- **Method:** POST
- **URL:** `/api/admin/signup`
- **Headers:**
  - `Content-Type: application/json`

#### Request Body Parameters
| Parameter | Type   | Required | Description                      |
| --------- | ------ | -------- | -------------------------------- |
| name      | string | Yes      | The full name of the admin.      |
| email     | string | Yes      | A unique email for the admin.    |
| password  | string | Yes      | The admin password in plain text.|

**Example Request Body:**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

### Example Responses

#### 201 - Successfully Submit
```json
{
  "message": "Successfully Submit",
  "data": {
    "_id": "609e125f6a0e6b0012f4a1c8",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "role": "admin"
    // ...other admin data...
  }
}
```

#### 409 - Conflict
```json
{
  "message": "User Already Exist with id john.doe@example.com"
}
```

#### 500 - Internal Server Error
```json
{
  "message": "Internal Server Error"
}
```

# Admin Login

## POST /api/admin/login

### Description
This endpoint allows an admin to log in using their email and password. On successful authentication, a JWT token is generated and set as an HTTP-only cookie in the response. The token can also be found in the response body.

### Request

- **Method:** POST
- **URL:** `/api/admin/login`
- **Headers:**
  - `Content-Type: application/json`

#### Request Body Parameters
| Parameter | Type   | Required | Description                   |
| --------- | ------ | -------- | ----------------------------- |
| email     | string | Yes      | The admin's email address.    |
| password  | string | Yes      | The admin's password.         |

**Example Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

### Example Responses

#### 200 - Login Successful
```json
{
  "message": "Login Successful",
  "token": "<jwt_token>"
}
```

#### 401 - Incorrect password
```json
{
  "message": "Incorrect password"
}
```

#### 404 - User Not Found
```json
{
  "message": "User Not Found"
}
```

#### 500 - Internal Server Error
```json
{
  "message": "Internal Server Error"
}
```

