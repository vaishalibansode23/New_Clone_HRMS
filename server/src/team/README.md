# Team API Documentation

This document describes the Team-related endpoints for the Interglade HRMS system.

---

## Base URL

```
/api/team
```

---

## Endpoints

### 1. Create Team

- **URL:** `/create`
- **Method:** `POST`
- **Description:** Creates a new team. Notifies all Admin, Admin-Hr, and Jr-Hr users.
- **Request Body:**
    ```json
    {
      "teamName": "string (required, unique)",
      "teamLead": "string (UserId, required)",
      "reportingManager": "string (UserId, required)",
      "members": ["string (UserId)"]
    }
    ```
- **Demo Example:**
    ```json
    {
      "teamName": "Frontend Team",
      "teamLead": "60f7c2b8e1d2c12a34567891",
      "reportingManager": "60f7c2b8e1d2c12a34567892",
      "members": ["60f7c2b8e1d2c12a34567893", "60f7c2b8e1d2c12a34567894"]
    }
    ```
- **Success Response:**
    - **Status Code:** `201`
    - **Body:**
      ```json
      {
        "message": "Successfully created team"
      }
      ```
- **Error Response:**
    - **Status Code:** `400`
    - **Body:**
      ```json
      {
        "message": "teamName teamLead reportingManager are required"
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

### 2. Get All Teams with Count

- **URL:** `/getallteams`
- **Method:** `GET`
- **Description:** Retrieves all teams with their team lead and member count.
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "message": "Success",
        "totalTeams": 2,
        "teamDetails": [
          {
            "teamName": "Frontend Team",
            "teamLead": "John Doe",
            "memberCount": 5
          }
        ]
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

### 3. Get Team Details by ID

- **URL:** `/getbyid/:teamId`
- **Method:** `GET`
- **Description:** Retrieves details of a team by its ID, including populated member info.
- **Path Parameter:**
    - `teamId`: string (Team ObjectId)
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "message": "Success",
        "teamDetail": {
          "_id": "60f7c2b8e1d2c12a34567895",
          "teamName": "Frontend Team",
          "teamLead": "60f7c2b8e1d2c12a34567891",
          "reportingManager": ["60f7c2b8e1d2c12a34567892"],
          "members": [
            {
              "_id": "60f7c2b8e1d2c12a34567893",
              "firstName": "Alice",
              "gender": "female",
              "status": "active",
              "role": "Employee",
              "departmentId": {
                "_id": "60f7c2b8e1d2c12a34567896",
                "deptType": "Technical",
                "deptName": "Development"
              },
              "designationId": {
                "_id": "60f7c2b8e1d2c12a34567897",
                "roleName": "Developer"
              },
              "shiftId": {
                "_id": "60f7c2b8e1d2c12a34567898",
                "shiftName": "Morning",
                "time": "10 to 07"
              }
            }
          ]
        }
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "Team Not Found"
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

### 4. Get All Team Leads

- **URL:** `/getteamlead`
- **Method:** `GET`
- **Description:** Retrieves all users with the role "TL" or "Admin".
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "message": "OK",
        "teamLeads": [
          {
            "_id": "60f7c2b8e1d2c12a34567891",
            "firstName": "John",
            "role": "TL"
          }
        ]
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "No Team Lead Found"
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

### 5. Get All Reporting Managers

- **URL:** `/getreportingmanager`
- **Method:** `GET`
- **Description:** Retrieves all users with the role "Reporting-Manager", "Admin", or "Admin-Hr".
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "message": "OK",
        "teamLeads": [
          {
            "_id": "60f7c2b8e1d2c12a34567892",
            "firstName": "Jane",
            "role": "Reporting-Manager"
          }
        ]
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "No Reporting Manager Found"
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

### 6. Get All Members

- **URL:** `/getmembers`
- **Method:** `GET`
- **Description:** Retrieves all users with the role "employee" or "admin-hr".
- **Success Response:**
    - **Status Code:** `200`
    - **Body:**
      ```json
      {
        "message": "OK",
        "members": [
          {
            "_id": "60f7c2b8e1d2c12a34567893",
            "firstName": "Alice",
            "role": "Employee"
          }
        ]
      }
      ```
- **Error Response:**
    - **Status Code:** `404`
    - **Body:**
      ```json
      {
        "message": "No members Found"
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
- All endpoints require authentication and role-based authorization (`Admin`, `Admin-Hr`).
- Data validation is performed using DTOs and `class-validator`.
- Creating a team will notify all Admin, Admin-Hr, and Jr-Hr users via socket or notification.

---
