# Basic-CRUD-API
# Task API

A simple RESTful CRUD API built with **Node.js** and **Express.js** as part of the FlyRank AI Backend Engineering Internship.

---

#  API Endpoints

The API contains the following endpoints:

| Method   | Endpoint     | Description                             | Success Status   |
| -------- | ------------ | --------------------------------------- | ---------------- |
| `GET`    | `/`          | Returns basic information about the API | `200 OK`         |
| `GET`    | `/health`    | Checks whether the server is running    | `200 OK`         |
| `GET`    | `/tasks`     | Returns all tasks                       | `200 OK`         |
| `GET`    | `/tasks/:id` | Returns a single task by ID             | `200 OK`         |
| `POST`   | `/tasks`     | Creates a new task                      | `201 Created`    |
| `PUT`    | `/tasks/:id` | Updates an existing task                | `200 OK`         |
| `DELETE` | `/tasks/:id` | Deletes a task                          | `204 No Content` |

---

#  1. Root Endpoint

## `GET /`

Returns basic information about the API.

### Request

```http
GET /
```

### Example

```bash
curl -i http://localhost:3000/
```

### Example Response

```json
{
  "name": "Task API",
  "version": "1.0",
  "endpoints": [
    "/tasks"
  ]
}
```

### Status Code

```text
200 OK
```

---

#  2. Health Check

## `GET /health`

Checks whether the API server is running correctly.

This type of endpoint is commonly used by monitoring systems and deployment platforms to determine whether a server is alive and responding to requests.

### Request

```http
GET /health
```

### Example

```bash
curl -i http://localhost:3000/health
```

### Response

```json
{
  "status": "ok"
}
```

### Status Code

```text
200 OK
```

---

#  3. Get All Tasks

## `GET /tasks`

Returns all tasks currently stored in memory.

### Request

```http
GET /tasks
```

### Example

```bash
curl -i http://localhost:3000/tasks
```

### Example Response

```json
[
  {
    "id": 1,
    "title": "Learn Node.js",
    "done": false
  },
  {
    "id": 2,
    "title": "Learn Express",
    "done": false
  },
  {
    "id": 3,
    "title": "Build REST API",
    "done": true
  }
]
```

### Status Code

```text
200 OK
```

---

#  4. Get a Single Task

## `GET /tasks/:id`

Returns one task using its unique ID.

The `:id` portion of the URL is a **path parameter**.

For example:

```text
/tasks/1
/tasks/2
/tasks/3
```

### Request

```http
GET /tasks/:id
```

### Example

```bash
curl -i http://localhost:3000/tasks/1
```

### Successful Response

```json
{
  "id": 1,
  "title": "Learn Node.js",
  "done": false
}
```

### Status Code

```text
200 OK
```

---

## Task Not Found

If the requested ID does not exist, the API returns:

### Example

```bash
curl -i http://localhost:3000/tasks/99
```

### Response

```json
{
  "error": "Task 99 not found"
}
```

### Status Code

```text
404 Not Found
```

The API does not return an empty `200 OK` response for a task that does not exist.

---

#  5. Create a Task

## `POST /tasks`

Creates a new task.

The client must send the task title in the JSON request body.

### Request

```http
POST /tasks
Content-Type: application/json
```

### Request Body

```json
{
  "title": "Learn Express"
}
```

### Example

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express"}'
```

### Successful Response

The server:

1. Creates a new task.
2. Assigns it the next available ID.
3. Sets `done` to `false`.
4. Adds it to the in-memory task list.
5. Returns the newly created task.

Example:

```json
{
  "id": 4,
  "title": "Learn Express",
  "done": false
}
```

### Status Code

```text
201 Created
```

---

## POST Validation

The API validates the request body.

A task cannot be created without a valid title.

### Invalid Request

```json
{}
```

or an empty title:

```json
{
  "title": ""
}
```

### Response

The API returns a JSON error describing the problem.

### Status Code

```text
400 Bad Request
```

This validation ensures that the server does not blindly trust client input.

---

#  6. Update a Task

## `PUT /tasks/:id`

Updates an existing task.

The endpoint accepts changes to:

* `title`
* `done`

The `id` is supplied as a path parameter.

### Request

```http
PUT /tasks/:id
Content-Type: application/json
```

### Example

```bash
curl -i -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Master Express","done":true}'
```

### Request Body

```json
{
  "title": "Master Express",
  "done": true
}
```

### Successful Response

```json
{
  "id": 1,
  "title": "Master Express",
  "done": true
}
```

### Status Code

```text
200 OK
```

---

## Partial Update

The update operation can modify either property individually.

For example, only changing `done`:

```json
{
  "done": true
}
```

Or only changing `title`:

```json
{
  "title": "Learn Advanced Express"
}
```

---

## Task Not Found

If the requested task ID does not exist:

```bash
curl -i -X PUT http://localhost:3000/tasks/99 \
  -H "Content-Type: application/json" \
  -d '{"done":true}'
```

The API returns a JSON error.

### Status Code

```text
404 Not Found
```

---

## PUT Validation

The update request is validated in the same way as task creation.

A missing or empty `title` is considered invalid when a title is supplied.

Invalid input returns:

```text
400 Bad Request
```

---

#  7. Delete a Task

## `DELETE /tasks/:id`

Deletes an existing task from the in-memory task list.

### Request

```http
DELETE /tasks/:id
```

### Example

```bash
curl -i -X DELETE http://localhost:3000/tasks/1
```

### Successful Response

The server returns no response body.

### Status Code

```text
204 No Content
```

---

## Task Not Found

If the requested task ID does not exist:

```bash
curl -i -X DELETE http://localhost:3000/tasks/99
```

The API returns a JSON error.

### Status Code

```text
404 Not Found
```

---

#  HTTP Status Codes

The API uses HTTP status codes to communicate the result of each request.

| Status Code | Meaning     | Used For                        |
| ----------- | ----------- | ------------------------------- |
| `200`       | OK          | Successful GET and PUT requests |
| `201`       | Created     | Successfully creating a task    |
| `204`       | No Content  | Successfully deleting a task    |
| `400`       | Bad Request | Invalid or missing request data |
| `404`       | Not Found   | Requested task does not exist   |

---

#  CRUD Mapping

The API follows the standard CRUD model:

| CRUD Operation | HTTP Method | Endpoint     | Purpose        |
| -------------- | ----------- | ------------ | -------------- |
| **Create**     | `POST`      | `/tasks`     | Add a new task |
| **Read**       | `GET`       | `/tasks`     | Get all tasks  |
| **Read**       | `GET`       | `/tasks/:id` | Get one task   |
| **Update**     | `PUT`       | `/tasks/:id` | Modify a task  |
| **Delete**     | `DELETE`    | `/tasks/:id` | Remove a task  |

---

#  Complete CRUD Example

The following sequence demonstrates a complete CRUD workflow.

## 1. Create

```bash
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn REST APIs"}'
```

Expected:

```text
201 Created
```

---

## 2. Read

Retrieve all tasks:

```bash
curl -i http://localhost:3000/tasks
```

Expected:

```text
200 OK
```

---

## 3. Read One

Retrieve the newly created task:

```bash
curl -i http://localhost:3000/tasks/4
```

Expected:

```text
200 OK
```

---

## 4. Update

Mark the task as completed:

```bash
curl -i -X PUT http://localhost:3000/tasks/4 \
  -H "Content-Type: application/json" \
  -d '{"done":true}'
```

Expected:

```text
200 OK
```

---

## 5. Delete

Delete the task:

```bash
curl -i -X DELETE http://localhost:3000/tasks/4
```

Expected:

```text
204 No Content
```

---

## 6. Confirm Deletion

Try to retrieve the deleted task:

```bash
curl -i http://localhost:3000/tasks/4
```

Expected:

```text
404 Not Found
```

---

#  Data Storage

This project intentionally uses **in-memory storage** rather than a database.

Conceptually, the server maintains a list similar to:

```javascript
const tasks = [
  {
    id: 1,
    title: "Learn Node.js",
    done: false
  },
  {
    id: 2,
    title: "Learn Express",
    done: false
  },
  {
    id: 3,
    title: "Build REST API",
    done: true
  }
];
```

This keeps the project focused on understanding API fundamentals before introducing databases.

### Persistence Limitation

Because the data exists only in server memory:

```text
Create task
     ↓
Stored in memory
     ↓
Restart server
     ↓
Memory is reset
     ↓
Created task is gone
```

No data is persisted between server restarts.

---
It will grow and face modifications in the future.
