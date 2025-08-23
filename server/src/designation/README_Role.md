# Role (Designation) API Documentation

This document describes the Role (Designation)-related endpoints for the Interglade HRMS system.

---

## Base URL

```
/api/role
```

---

## Endpoints

### 1. Create Role

- **URL:** `/create`
- **Method:** `POST`
- **Description:** Creates a new role (designation) under a department.
- **Request Body:**
    ```json
    {
      "departmentId": "string (MongoId, required)",
      "roleName": "string (required)"
    }
    ```
- **Demo Example:**
    ```json
    {
      "departmentId": "60f7c2b8e1d2c12a34567891",
      "roleName": "Senior Developer"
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
            "_id": "60f7c2b8e1d2c12a34567892",
            "departmentId": "60f7c2b8e1d2c12a34567891",
            "roleName": "Senior Developer"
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

### 2. Get All Roles

- **URL:** `/getall`
- **Method:** `GET`
- **Description:** Retrieves all roles (designations) with pagination and department/organization info.
- **Query Parameters (optional):**
    - `page`: number (default: 1)
    - `limit`: number (default: 10)
    - `sort`: string (e.g., "roleName")
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "message": "Getting all records",
        "data": [
          {
            "_id": "60f7c2b8e1d2c12a34567892",
            "departmentId": {
              "_id": "60f7c2b8e1d2c12a34567891",
              "deptName": "Development",
              "deptType": "Technical",
              "organizationId": {
                "_id": "60f7c2b8e1d2c12a34567890",
                "organizationName": "Acme Corp",
                "location": "New York"
              }
            },
            "roleName": "Senior Developer"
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

### 3. Get Role By Id

- **URL:** `/getbyid/:roleId`
- **Method:** `GET`
- **Description:** Retrieves a single role (designation) by its ID, including department and organization info.
- **Path Parameter:**
    - `roleId`: string (Role ObjectId)
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "data": {
          "_id": "60f7c2b8e1d2c12a34567892",
          "departmentId": {
            "_id": "60f7c2b8e1d2c12a34567891",
            "deptName": "Development",
            "deptType": "Technical",
            "organizationId": {
              "_id": "60f7c2b8e1d2c12a34567890",
              "organizationName": "Acme Corp",
              "location": "New York"
            }
          },
          "roleName": "Senior Developer"
        },
        "message": "Role found"
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Role not exist"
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

### 4. Update Role

- **URL:** `/update/:roleId`
- **Method:** `PATCH`
- **Description:** Updates the name and/or department of a role (designation).
- **Path Parameter:**
    - `roleId`: string (Role ObjectId)
- **Request Body:**
    ```json
    {
      "roleName": "string (required)",
      "departmentId": "string (MongoId, required)"
    }
    ```
- **Demo Example:**
    ```json
    {
      "roleName": "Lead Developer",
      "departmentId": "60f7c2b8e1d2c12a34567891"
    }
    ```
- **Success Response:**
    - **Status Code:** `204`
    - **Body:**
      ```json
      {
        "message": "updated Successfully",
        "data": {
          "_id": "60f7c2b8e1d2c12a34567892",
          "departmentId": "60f7c2b8e1d2c12a34567891",
          "roleName": "Lead Developer"
        }
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Role not exist"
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

### 5. Delete Role

- **URL:** `/delete/:roleId`
- **Method:** `DELETE`
- **Description:** Deletes a role (designation) by its ID.
- **Path Parameter:**
    - `roleId`: string (Role ObjectId)
- **Success Response:**
    - **Status Code:** `204`
    - **Body:**
      ```json
      {
        "message": "deleted Successfully",
        "data": {
          "_id": "60f7c2b8e1d2c12a34567892",
          "departmentId": "60f7c2b8e1d2c12a34567891",
          "roleName": "Lead Developer"
        }
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Role not exist"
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

### 6. Get Roles By Department

- **URL:** `/getbydept/:deptId`
- **Method:** `GET`
- **Description:** Retrieves all roles for a given department by its ID.
- **Path Parameter:**
    - `deptId`: string (Department ObjectId)
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "data": [
          { "roleName": "Software Engineer" },
          { "roleName": "QA Engineer" }
        ],
        "message": "Success"
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "no roles exist"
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
- Deleting a role may also delete related users (see model hooks).

---

