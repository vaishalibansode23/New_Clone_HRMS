# Department API Documentation

This document describes the Department-related endpoints for the Interglade HRMS system.

---

## Base URL

```
/api/dept
```

---

## Endpoints

### 1. Create Department

- **URL:** `/create`
- **Method:** `POST`
- **Description:** Creates a new department under an organization.
- **Request Body:**
    ```json
    {
      "organizationId": "string (MongoId, required)",
      "deptType": "string (required, 'Technical' or 'Non Technical')",
      "deptName": "string (required)"
    }
    ```
- **Demo Example:**
    ```json
    {
      "organizationId": "60f7c2b8e1d2c12a34567890",
      "deptType": "Technical",
      "deptName": "Development"
    }
    ```
- **Success Response:**
    - **Status Code:** `201`
    - **Body:**
      ```json
      {
        "message": "Success",
        "data": {
          "status": 201,
          "message": "Success",
          "data": {
            "_id": "60f7c2b8e1d2c12a34567891",
            "organizationId": "60f7c2b8e1d2c12a34567890",
            "deptType": "Technical",
            "deptName": "Development",
            "createdAt": "2024-06-19T12:00:00.000Z",
            "__v": 0
          }
        }
      }
      ```
- **Error Response:**
    - **Status Code:** `500`
    - **Body:**
      ```json
      {
        "message": "Internal Server Error"
      }
      ```

---

### 2. Get All Departments

- **URL:** `/getall`
- **Method:** `GET`
- **Description:** Retrieves all departments with pagination and organization info.
- **Query Parameters (optional):**
    - `page`: number (default: 1)
    - `limit`: number (default: 10)
    - `sort`: string (e.g., "deptName")
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "message": "Getting all records",
        "data": [
          {
            "_id": "60f7c2b8e1d2c12a34567891",
            "organizationId": "60f7c2b8e1d2c12a34567890",
            "deptType": "Technical",
            "deptName": "Development",
            "createdAt": "2024-06-19T12:00:00.000Z",
            "organization": {
              "organizationName": "Acme Corp",
              "location": "New York"
            }
          }
        ],
        "meta": {
          "total": 1,
          "page": 1,
          "pages": 1
        }
      }
      ```
- **Error Response:**
    - **Status Code:** `500`
    - **Body:**
      ```json
      {
        "message": "Internal Server Error"
      }
      ```

---

### 3. Get Department By Id

- **URL:** `/getbyid/:deptId`
- **Method:** `GET`
- **Description:** Retrieves a single department by its ID, including organization info.
- **Path Parameter:**
    - `deptId`: string (Department ObjectId)
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "data": {
          "_id": "60f7c2b8e1d2c12a34567891",
          "organizationId": {
            "_id": "60f7c2b8e1d2c12a34567890",
            "organizationName": "Acme Corp",
            "location": "New York"
          },
          "deptType": "Technical",
          "deptName": "Development",
          "createdAt": "2024-06-19T12:00:00.000Z"
        },
        "message": "Department found"
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Department not exist"
      }
      ```
    - **Status Code:** `500`
    - **Body:**
      ```json
      {
        "message": "Internal Server Error"
      }
      ```

---

### 4. Update Department

- **URL:** `/update/:deptId`
- **Method:** `PATCH`
- **Description:** Updates the name, type, or organization of a department.
- **Path Parameter:**
    - `deptId`: string (Department ObjectId)
- **Request Body:**
    ```json
    {
      "deptName": "string (required)",
      "deptType": "string (required, 'Technical' or 'Non Technical')",
      "organizationId": "string (MongoId, required)"
    }
    ```
- **Demo Example:**
    ```json
    {
      "deptName": "QA",
      "deptType": "Non Technical",
      "organizationId": "60f7c2b8e1d2c12a34567890"
    }
    ```
- **Success Response:**
    - **Status Code:** `204`
    - **Body:**
      ```json
      {
        "message": "updated Successfully",
        "data": {
          "_id": "60f7c2b8e1d2c12a34567891",
          "organizationId": "60f7c2b8e1d2c12a34567890",
          "deptType": "Non Technical",
          "deptName": "QA",
          "createdAt": "2024-06-19T12:00:00.000Z"
        }
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Department not exist"
      }
      ```
    - **Status Code:** `500`
    - **Body:**
      ```json
      {
        "message": "Internal Server Error"
      }
      ```

---

### 5. Delete Department

- **URL:** `/delete/:deptId`
- **Method:** `DELETE`
- **Description:** Deletes a department by its ID.
- **Path Parameter:**
    - `deptId`: string (Department ObjectId)
- **Success Response:**
    - **Status Code:** `204`
    - **Body:**
      ```json
      {
        "message": "deleted Successfully",
        "data": {
          "_id": "60f7c2b8e1d2c12a34567891",
          "organizationId": "60f7c2b8e1d2c12a34567890",
          "deptType": "Technical",
          "deptName": "Development",
          "createdAt": "2024-06-19T12:00:00.000Z"
        }
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Department not exist"
      }
      ```
    - **Status Code:** `500`
    - **Body:**
      ```json
      {
        "message": "Internal Server Error"
      }
      ```

---

### 6. Get Departments By Organization

- **URL:** `/getbyorg/:orgId/`
- **Method:** `GET`
- **Description:** Retrieves all departments for a given organization by its ID.
- **Path Parameter:**
    - `orgId`: string (Organization ObjectId)
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "data": [
          {
            "deptName": "Development"
          },
          {
            "deptName": "QA"
          }
        ],
        "message": "Success"
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Department not exist"
      }
      ```
    - **Status Code:** `500`
    - **Body:**
      ```json
      {
        "message": "Internal Server Error"
      }
      ```

---


## Notes

- All endpoints return JSON responses.
- Some endpoints may require authentication and authorization (middleware is present but commented out).
- Data validation is performed using DTOs and `class-validator`.
- Deleting a department may also delete related roles (see model hooks).