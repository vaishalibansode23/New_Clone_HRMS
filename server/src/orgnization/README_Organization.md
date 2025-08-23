# Organization API Documentation

This document describes the Organization-related endpoints for the Interglade HRMS system.

---

## Base URL

```
/api/organization
```

---

## Endpoints

### 1. Create Organization

- **URL:** `/create`
- **Method:** `POST`
- **Description:** Creates a new organization.
- **Request Body:**
    ```json
    {
      "organizationName": "string (required)",
      "location": "string (required)"
    }
    ```
- **Success Response:**
    - **Status Code:** `201`
    - **Body:**
      ```json
      {
        "message": "Success"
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

### 2. Get All Organizations

- **URL:** `/getall`
- **Method:** `GET`
- **Description:** Retrieves all organizations with pagination support.
- **Query Parameters (optional):**
    - `page`: number (default: 1)
    - `limit`: number (default: 10 or as set in pagination)
    - `sort`: string (e.g., "organizationName")
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "message": "Getting all records",
        "data": [ { ...organization objects... } ],
        "meta": {
          "total": 0,
          "page": 1,
          "pages": 0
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

### 3. Get Organization By Id

- **URL:** `/getbyid/:orgId`
- **Method:** `GET`
- **Description:** Retrieves a single organization by its ID.
- **Path Parameter:**
    - `orgId`: string (Organization ObjectId)
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "data": { ...organization object... },
        "message": "Organization found"
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Organization not exist"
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

### 4. Update Organization

- **URL:** `/update/:orgId`
- **Method:** `PATCH`
- **Description:** Updates the name and/or location of an organization.
- **Path Parameter:**
    - `orgId`: string (Organization ObjectId)
- **Request Body:**
    ```json
    {
      "location": "string (required)",
      "OrganizationName": "string (required)"
    }
    ```
- **Success Response:**
    - **Status Code:** `204`
    - **Body:**
      ```json
      {
        "message": "updated Successfully"
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Organization not exist"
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

### 5. Delete Organization

- **URL:** `/delete/:orgId`
- **Method:** `DELETE`
- **Description:** Deletes an organization by its ID. Also deletes all departments associated with the organization.
- **Path Parameter:**
    - `orgId`: string (Organization ObjectId)
- **Success Response:**
    - **Status Code:** `204`
    - **Body:**
      ```json
      {
        "message": "deleted Successfully"
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Organization not exist"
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
- Deleting an organization will also delete all related departments.

---

**Place this file as `README.md` inside the `organization` folder.**