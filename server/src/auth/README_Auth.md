# Auth API Endpoints Documentation

This document describes the OTP-related authentication endpoints available under `/api/auth`.

## 1. Send OTP

- **Endpoint:** `POST /api/auth/send-otp`
- **Description:** Sends a One-Time Password (OTP) to the user's email for password reset or verification.
- **Authentication:** Required (user must be authenticated)
- **Request Body:**
  ```json
  {
    "email": "user@example.com"
  }
  ```
- **Response:**
  - **200 OK**: OTP sent successfully
    ```json
    { "message": "Otp sent succesfully" }
    ```
  - **404 Not Found**: User does not exist
    ```json
    { "status": 404, "message": "user not exist" }
    ```
  - **400 Bad Request**: Invalid request or error
    ```json
    { "error": "<error message>" }
    ```

## 2. Verify OTP

- **Endpoint:** `POST /api/auth/verify-otp`
- **Description:** Verifies the OTP sent to the user's email.
- **Authentication:** Required (user must be authenticated)
- **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "otp": "123456"
  }
  ```
- **Response:**
  - **200 OK**: OTP verified successfully
    ```json
    { "status": 200, "message": "OTP verified successfully" }
    ```
  - **400 Bad Request**: Invalid or expired OTP
    ```json
    { "error": "Invalid or expired OTP" }
    ```

## 3. Reset Password

- **Endpoint:** `POST /api/auth/reset-password`
- **Description:** Resets the user's password using a valid OTP.
- **Authentication:** Required (user must be authenticated)
- **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "otp": "123456",
    "password": "newPassword123"
  }
  ```
- **Response:**
  - **200 OK**: Password updated successfully
    ```json
    { "message": "Password updated successfully" }
    ```
  - **404 Not Found**: Invalid OTP or password
    ```json
    { "message": "Invalid otp or password" }
    ```
  - **400 Bad Request**: Error in request
    ```json
    { "error": "<error message>" }
    ```

---

**Note:** All endpoints require authentication (valid access token in headers or cookies). Ensure to send the request body as JSON.
