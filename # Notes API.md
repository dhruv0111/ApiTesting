# Notes API

A simple Express.js server for managing notes with basic CRUD operations.

## Table of Contents

- [Overview](#overview)
- [Setup](#setup)
- [API Endpoints](#api-endpoints)
  - [GET /](#get-)
  - [POST /notes](#post-notes)
  - [GET /notes](#get-notes)
  - [DELETE /notes/:index](#delete-notesindex)
  - [PATCH /notes/:index](#patch-notesindex)
- [Test Data](#test-data)
- [Example Requests & Responses](#example-requests--responses)
- [Notes](#notes)

---

## Overview

This server provides a RESTful API to create, read, update, and delete notes. Each note contains a `title` and a `description`. Notes are stored in-memory (not persisted).

## Setup

1. Install dependencies:
    ```sh
    npm install
    ```
2. Start the server:
    ```sh
    node server.js
    ```
   The server listens on port `3000`.

## API Endpoints

### GET /

- **Description:** Returns a welcome message.
- **Response:**
  ```text
  Hellow World!
  ```

---

### POST /notes

- **Description:** Add a new note.
- **Request Body:**
  ```json
  {
    "title": "Sample Title",
    "description": "Sample Description"
  }
  ```
- **Response:**
  ```json
  {
    "message": "note added successfully"
  }
  ```

---

### GET /notes

- **Description:** Retrieve all notes.
- **Response:**
  ```json
  [
    {
      "title": "Sample Title",
      "description": "Sample Description"
    }
  ]
  ```

---

### DELETE /notes/:index

- **Description:** Delete a note by its index in the array.
- **URL Parameter:**  
  `index` (integer) — the position of the note in the array.
- **Response:**
  ```json
  {
    "message": "note deleted successfully"
  }
  ```

---

### PATCH /notes/:index

- **Description:** Update the title of a note by its index.
- **URL Parameter:**  
  `index` (integer) — the position of the note in the array.
- **Request Body:**
  ```json
  {
    "title": "Updated Title"
  }
  ```
- **Response:**
  ```json
  {
    "message": "note updated successfully"
  }
  ```

---

## Test Data

Example note object:
```json
{
  "title": "Meeting Notes",
  "description": "Discuss project requirements"
}
```

## Example Requests & Responses

### Add a Note

**Request:**
```http
POST /notes
Content-Type: application/json

{
  "title": "Shopping List",
  "description": "Eggs, Milk, Bread"
}
```
**Response:**
```json
{
  "message": "note added successfully"
}
```

### Get All Notes

**Request:**
```http
GET /notes
```
**Response:**
```json
[
  {
    "title": "Shopping List",
    "description": "Eggs, Milk, Bread"
  }
]
```

### Update a Note

**Request:**
```http
PATCH /notes/0
Content-Type: application/json

{
  "title": "Updated Shopping List"
}
```
**Response:**
```json
{
  "message": "note updated successfully"
}
```

### Delete a Note

**Request:**
```http
DELETE /notes/0
```
**Response:**
```json
{
  "message": "note deleted successfully"
}
```

---

## Notes

- Notes are stored in an in-memory array and will be lost when the server restarts.
- The `index` parameter in the URL refers to the position of the note in the array (starting from 0).
- Deleting a note with `delete notes[index]` leaves an empty slot (`undefined`) in the array. For production, consider using `splice` for removal.
- Only the `title` can be updated with the PATCH endpoint.

---

## Author

- Your Name
