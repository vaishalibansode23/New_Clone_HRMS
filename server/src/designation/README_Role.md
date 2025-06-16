# `/api/role/create` Endpoint Documentation

## Description

Creates a new role in the system. The role must be associated with an existing department.

## Request

- **Method:** `POST`
- **Endpoint:** `/api/role/create`
- **Content-Type:** `application/json`

### Request Body

```json
{
    "deptId": "ObjectId of the department",
    "roleName": "Name of the role"
}
```

- `deptId` (string, required): MongoDB ObjectId referencing the department.
- `roleName` (string, required): Name of the role to be created.

## Example Request

```json
POST /api/role/create
Content-Type: application/json

{
    "deptId": "60c72b2f9b1d8e001c8e4b8a",
    "roleName": "HR Manager"
}
```

## Responses

| Status Code | Description                        |
|-------------|------------------------------------|
| 201         | Role created successfully          |
| 400         | Invalid input data                 |
| 404         | Department not found               |
| 500         | Internal server error              |

## Related Files

- `role.controller.ts`: Handles the HTTP request and response logic.
- `role.service.ts`: Contains the business logic for creating a role.
- `role.repo.ts`: Manages database operations for the Role model.

## Model Reference

```ts
interface IRole {
    deptId: mongoose.Schema.Types.ObjectId,
    roleName: string
}
```