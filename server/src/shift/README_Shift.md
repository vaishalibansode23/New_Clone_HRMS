# Shift API Documentation

This document describes the Shift and Shift Request endpoints for the Interglade HRMS system.

---

## Base URL

```
/api/shift
```

---

## Endpoints

### 1. Create Shift

- **URL:** `/create`
- **Method:** `POST`
- **Description:** Creates a new shift.
- **Request Body:**
    ```json
    {
      "shiftName": "string (required, one of: 'General', 'Morning', 'Evening', 'Night')",
      "fromTime": "string (optional, default: '09:00 AM')",
      "toTime": "string (optional, default: '06:00 AM')"
    }
    ```
- **Demo Example:**
    ```json
    {
      "shiftName": "Morning",
      "fromTime": "10:00 AM",
      "toTime": "07:00 PM"
    }
    ```
- **Success Response:**
    - **Status Code:** `201`
    - **Body:**
      ```json
      {
        "message": "Success",
        "data": {
          "_id": "60f7c2b8e1d2c12a34567893",
          "shiftName": "Morning",
          "fromTime": "10:00 AM",
          "toTime": "07:00 PM"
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

### 2. Get All Shifts

- **URL:** `/getall`
- **Method:** `GET`
- **Description:** Retrieves all shifts with pagination.
- **Query Parameters (optional):**
    - `page`: number (default: 1)
    - `limit`: number (default: 10)
    - `sort`: string (e.g., "shiftName")
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "message": "Getting all records",
        "data": [
          {
            "_id": "60f7c2b8e1d2c12a34567893",
            "shiftName": "Morning",
            "fromTime": "10:00 AM",
            "toTime": "07:00 PM"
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

### 3. Get Shift By Id

- **URL:** `/getbyid/:shiftId`
- **Method:** `GET`
- **Description:** Retrieves a single shift by its ID.
- **Path Parameter:**
    - `shiftId`: string (Shift ObjectId)
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "data": {
          "_id": "60f7c2b8e1d2c12a34567893",
          "shiftName": "Morning",
          "fromTime": "10:00 AM",
          "toTime": "07:00 PM"
        },
        "message": "Shift found"
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Shift not exist"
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

### 4. Update Shift

- **URL:** `/update/:shiftId`
- **Method:** `PATCH`
- **Description:** Updates the name and/or time of a shift.
- **Path Parameter:**
    - `shiftId`: string (Shift ObjectId)
- **Request Body:**
    ```json
    {
      "shiftName": "string (optional, one of: 'General', 'Morning', 'Evening', 'Night')",
      "fromTime": "string (optional)",
      "toTime": "string (optional)"
    }
    ```
- **Demo Example:**
    ```json
    {
      "shiftName": "Evening",
      "fromTime": "11:00 AM",
      "toTime": "08:00 PM"
    }
    ```
- **Success Response:**
    - **Status Code:** `204`
    - **Body:**
      ```json
      {
        "message": "updated Successfully",
        "data": {
          "_id": "60f7c2b8e1d2c12a34567893",
          "shiftName": "Evening",
          "fromTime": "11:00 AM",
          "toTime": "08:00 PM"
        }
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Shift not exist"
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

### 5. Delete Shift

- **URL:** `/delete/:shiftId`
- **Method:** `DELETE`
- **Description:** Deletes a shift by its ID.
- **Path Parameter:**
    - `shiftId`: string (Shift ObjectId)
- **Success Response:**
    - **Status Code:** `204`
    - **Body:**
      ```json
      {
        "message": "deleted Successfully",
        "data": {
          "_id": "60f7c2b8e1d2c12a34567893",
          "shiftName": "Evening",
          "fromTime": "11:00 AM",
          "toTime": "08:00 PM"
        }
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Shift not exist"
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

### 6. Shift Change Request

- **URL:** `/shiftrequest`
- **Method:** `POST`
- **Description:** Allows an employee to request a shift change. Notifies admins and HRs.
- **Request Body:**
    ```json
    {
      "empId": "string (MongoId, required)",
      "deptName": "string (required, department name or id)",
      "empName": "string (required)",
      "oldShift": "string (MongoId, required, current shift id)",
      "newShift": "string (MongoId, required, requested shift id)",
      "description": "string (required)"
    }
    ```
- **Demo Example:**
    ```json
    {
      "empId": "60f7c2b8e1d2c12a34567894",
      "deptName": "Development",
      "empName": "John Doe",
      "oldShift": "60f7c2b8e1d2c12a34567893",
      "newShift": "60f7c2b8e1d2c12a34567895",
      "description": "Need to change shift due to personal reasons"
    }
    ```
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "message": "Successfully applied for shift change request",
        "data": {
          "_id": "60f7c2b8e1d2c12a34567896",
          "empId": "60f7c2b8e1d2c12a34567894",
          "empName": "John Doe",
          "deptName": "Development",
          "oldShift": "60f7c2b8e1d2c12a34567893",
          "newShift": "60f7c2b8e1d2c12a34567895",
          "status": "Pending",
          "description": "Need to change shift due to personal reasons"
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

## Notes

- All endpoints return JSON responses.
- Some endpoints may require authentication and authorization.
- Data validation is performed using DTOs and `class-validator`.
- Shift change requests notify admins and HRs via socket or notification.
- The shift model uses `shiftName`, `fromTime`, and `toTime` fields (not a single `time` field).

---

