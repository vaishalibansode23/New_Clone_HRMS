# Department API Documentation

## Endpoint: `/api/dept/create`

Creates a new department in the system.

### Method
`POST`

### Request Body

Send a JSON object with the following fields:

| Field           | Type      | Required | Description                                 |
|-----------------|-----------|----------|---------------------------------------------|
| organizationId  | ObjectId  | Yes      | MongoDB ObjectId of the organization        |
| deptName        | string    | Yes      | Name of the department                      |
| deptType        | string    | Yes      | Type of department: `Technical` or `Non Technical` |

#### Example
```json
{
    "organizationId": "60f7c0b8e1b1c8a1b8e1b1c8",
    "deptName": "Human Resources",
    "deptType": "Non Technical"
}
```

### Response

#### Success (201 Created)
```json
{
    "message": "Department created successfully",
    "department": {
        "_id": "60f7c0b8e1b1c8a1b8e1b1c9",
        "organizationId": "60f7c0b8e1b1c8a1b8e1b1c8",
        "deptName": "Human Resources",
        "deptType": "Non Technical",
        "createdAt": "2024-06-01T12:00:00.000Z"
    }
}
```

#### Error Responses

- **400 Bad Request**: Missing or invalid fields.
- **500 Internal Server Error**: Server error.

### Related Files

- **department.model.ts**: Defines the Dept schema and model.
- **department.repo.ts**: Handles database operations for departments.
- **department.service.ts**: Contains business logic for department creation.
- **department.controller.ts**: Handles HTTP requests and responses for department endpoints.
