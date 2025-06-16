# /api/emp/create Endpoint

## Description
Creates a new employee record in the system. This endpoint accepts both text and file inputs. It handles:
- **User personal & employment details**
- **Address information** (using dot notation for nested fields)
- **Documentation uploads** (for necessary verification files)

On successful creation, a temporary password is generated and sent via email to the employee.

## HTTP Method
**POST**

## URL
`/api/emp/create`

## Request Headers
- **Content-Type:** multipart/form-data

## Request Body

The request body is a multipart/form-data payload containing both text fields and file uploads.

### Text Fields

| Field          | Type   | Required | Accepted Values / Format                         | Description                                                     |
|----------------|--------|----------|--------------------------------------------------|-----------------------------------------------------------------|
| firstName      | string | Yes      | Any valid string                                 | First name of the employee                                      |
| middleName     | string | No       | Any valid string                                 | Middle name of the employee (if applicable)                     |
| lastName       | string | Yes      | Any valid string                                 | Last name of the employee                                       |
| gender         | string | Yes      | 'male', 'female'                                 | Gender of the employee                                            |
| dob            | Date   | Yes      | ISO date string (YYYY-MM-DD)                     | Date of birth                                                   |
| doj            | Date   | Yes      | ISO date string (YYYY-MM-DD)                     | Date of joining                                                 |
| status         | string | Yes      | 'active', 'inactive'                             | Employment status                                               |
| mobileNumber   | string | Yes      | Any valid phone number                           | Mobile contact number                                             |
| role           | string | Yes      | 'employee'                                       | Role of the user (for employee creation)                         |
| email          | string | Yes      | Valid email address                              | Email address (used for sending the temporary password)           |
| organizationId | string | Yes      | MongoDB ObjectId format                          | Identifier for the organization                                 |
| departmentId   | string | Yes      | MongoDB ObjectId format                          | Identifier for the department                                   |
| designationId  | string | Yes      | MongoDB ObjectId format                          | Identifier for the designation                                  |
| shiftId        | string | Yes      | MongoDB ObjectId format                          | Identifier for the shift                                        |

### Address Fields

Address information is included using dot notation to create nested objects:

| Field                                | Type   | Required | Format/Example                                    | Description                                         |
|--------------------------------------|--------|----------|--------------------------------------------------|-----------------------------------------------------|
| currentAddress.street                | string | Yes      | e.g., "123 Main St"                               | Street address for current residence                |
| currentAddress.city                  | string | Yes      | e.g., "Anytown"                                  | City name for current residence                     |
| currentAddress.state                 | string | Yes      | e.g., "CA"                                       | State for current residence                         |
| currentAddress.zip                   | string | Yes      | e.g., "12345"                                    | ZIP or postal code for current residence            |
| currentAddress.country               | string | Yes      | e.g., "USA"                                      | Country for current residence                       |
| permanentAddress.street              | string | Yes      | e.g., "456 Second St"                            | Street address for permanent residence              |
| permanentAddress.city                | string | Yes      | e.g., "Othertown"                                | City name for permanent residence                   |
| permanentAddress.state               | string | Yes      | e.g., "TX"                                       | State for permanent residence                       |
| permanentAddress.zip                 | string | Yes      | e.g., "67890"                                    | ZIP or postal code for permanent residence          |
| permanentAddress.country             | string | Yes      | e.g., "USA"                                      | Country for permanent residence                     |

> **Note:** The AddressRepo uses a helper function to convert these dot notation keys into nested objects before saving.

### File Fields (Documentation)

The following files are expected in the request (each with a maximum count of 1):

| Field               | Type  | Required | Description                                             |
|---------------------|-------|----------|---------------------------------------------------------|
| adharCard           | File  | Yes      | Scanned copy of the Adhar Card                          |
| panCard             | File  | Yes      | Scanned copy of the PAN Card                            |
| bankBook            | File  | Yes      | Copy of the Bank Book                                   |
| xStandardMarksheet  | File  | Yes      | 10th standard marksheet                                 |
| xiiStandardMarksheet| File  | Yes      | 12th standard marksheet                                 |
| degree              | File  | Yes      | Degree certificate                                      |
| experinceLetter     | File  | No       | Experience letter (if available)                        |
| photo               | File  | Yes      | Employee’s photograph                                   |

## Responses

### Success Response
- **Status Code:** 201 Created
- **Body:**
```
{
  "message": "employee created successfully"
}
```

### Conflict Response
- **Status Code:** 409 Conflict
- **Body:**
```
{
  "message": "User Already Exist with id <email>"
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

> **Additional Information:**  
> On a successful request, the endpoint auto-generates an employee ID and a temporary password, and sends an email to the user with instructions to complete their profile.

--------------------------------------------------------------------------------------------

# /api/emp/hrcreation Endpoint

## Description
Creates a new HR record in the system. This endpoint is secured with authentication and role-based authorization (only users with the "admin" role can access it). A temporary password is generated for the newly created HR, which is then sent via email.

## HTTP Method
**POST**

## URL
`/api/emp/hrcreation`

## Request Headers
- **Content-Type:** application/json
- **Authorization:** Bearer &lt;token&gt;

## Request Body

The request body should be a JSON object containing the following field:

| Field | Type   | Required | Accepted Values / Format  | Description                   |
|-------|--------|----------|---------------------------|-------------------------------|
| email | string | Yes      | Valid email address       | Email address of the HR user  |

**Example:**
```
{
  "email": "hr@example.com"
}
```

## Responses

### Success Response
- **Status Code:** 201 Created
- **Body:**
```
{
  "message": "HR created",
  "data": { ... } // Newly created HR user data
}
```

### Conflict Response
- **Status Code:** 409 Conflict
- **Body:**
```
{
  "message": "User Already Exist with id hr@example.com"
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

> **Additional Information:**  
> On successful creation, a temporary password is generated and emailed to the provided email address. Make sure the request is made by an authenticated admin user.

---------------------------------------------------

# /api/emp/getall Endpoint

## Description
Retrieves a list of all employee records from the system. This endpoint is secured with authentication and role-based authorization; only users with the "admin" role are permitted to access it. The returned employee objects include all reference fields populated (such as organization, department, designation, shift, address, and documentation).

## HTTP Method
**GET**

## URL
`/api/emp/getall`

## Request Headers
- **Authorization:** Bearer &lt;token&gt;

## Request Parameters
_None_

## Responses

### Success Response
- **Status Code:** 200 OK
- **Body:**
```
{
  "message": "data fetch successfully",
  "data": [
      {
          "empId": "EMP001",
          "firstName": "John",
          "middleName": "A.",
          "lastName": "Doe",
          "gender": "male",
          "dob": "1990-01-01T00:00:00.000Z",
          "doj": "2025-05-31T00:00:00.000Z",
          "status": "active",
          "mobileNumber": "1234567890",
          "role": "employee",
          "email": "john.doe@example.com",
          "organizationId": { /* populated organization details */ },
          "departmentId": { /* populated department details */ },
          "designationId": { /* populated designation details */ },
          "shiftId": { /* populated shift details */ },
          "documentId": { /* populated documentation details */ },
          "addressId": { /* populated address details */ }
          // ... any other fields
      },
      // ... additional employee objects
  ]
}
```

### Not Found Response
- **Status Code:** 404 Not Found
- **Body:**
```
{
  "message": "no data availabel"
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

> **Additional Information:**  
> Make sure the request is made by an authenticated admin user with a valid token. The endpoint returns employee records with all related reference data populated.