# Organization API

## Create Organization

**Endpoint:**  
`POST /api/organization/create`

**Description:**  
Creates a new organization with the provided name and location.

---

### Request Body

Send a JSON object with the following fields:

| Field             | Type   | Required | Description                  |
|-------------------|--------|----------|------------------------------|
| organizationName  | string | Yes      | Name of the organization     |
| location          | string | Yes      | Location of the organization |

**Example:**
```json
{
  "organizationName": "Acme Corp",
  "location": "New York"
}
```

---

### Response

- **Success (201):**
  ```json
  {
    "message": "Success"
  }
  ```

- **Validation Error (400):**
  ```json
  {
    "message": "Validation error message"
  }
  ```

- **Internal Server Error (500):**
  ```json
  {
    "message": "Internal Server Error"
  }
  ```

---

### Notes

- Both `organizationName` and `location` are required fields.
- The endpoint uses DTO validation middleware.
- On success, the organization is created and a success message is returned.

---