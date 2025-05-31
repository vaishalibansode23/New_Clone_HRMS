# Organization API

## Create Organization

**POST** `/api/organization/create`

Creates a new organization.

### Request Body

```json
{
  "organizationName": "Acme Corp",
  "location": "New York"
}
```

### Responses

- **201 Success**
  ```json
  { "message": "Success" }
  ```
- **400 Validation Error**
  ```json
  { "message": "Validation error message" }
  ```
- **500 Internal Server Error**
  ```json
  { "message": "Internal Server Error" }
  ```

**Note:**  
Both fields are required. Uses DTO validation.