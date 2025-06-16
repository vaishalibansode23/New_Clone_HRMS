# /api/shift/create Endpoint

## Description
Creates a new shift record in the system. This endpoint is secured with authentication and role-based authorization; only users with the roles "admin" or "admin-hr" can access it.

## HTTP Method
**POST**

## URL
`/api/shift/create`

## Request Headers
- **Content-Type:** application/json
- **Authorization:** Bearer &lt;token&gt;

## Request Body
The request body must be a JSON object with the following fields:

| Field     | Type   | Required | Accepted Values                                      | Description                      |
|-----------|--------|----------|------------------------------------------------------|----------------------------------|
| shiftName | string | Yes      | 'General', 'Morning', 'Evening', 'Night'             | Name of the shift                |
| time      | string | Yes      | '9 to 6', '10 to 7', '11 to 8', '12 to 9'             | Time slot of the shift           |

**Example:**
```
{
  "shiftName": "Morning",
  "time": "10 to 7"
}
```

## Responses

### Success Response
- **Status Code:** 201 Created
- **Body:**
```
{
  "message": "Success",
  "data": {
      "code": 200,
      "message": "Success"
  }
}
```

### Error Response
- **Status Code:** 500 Internal Server Error
- **Body:**
```
{
  "message": "Internal Server Error"
}
```

> **Note:** Ensure the input values strictly follow the accepted values as defined above to avoid validation or uniqueness errors.