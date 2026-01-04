# DeepThought CultureTech API

This is an Event Management API built with Node.js, Express, and MongoDB. It provides CRUD operations for events, including image uploads and pagination support.

## Features

- Create, Read, Update, Delete events
- Image upload for events
- Pagination for latest events
- MongoDB integration

## Installation

1. Clone the repository.
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file in the root directory and add your MongoDB URI:
   ```
   MONGO_URI=mongodb://localhost:27017
   ```
4. Start the server:
   ```
   node server.js
   ```
   The server will run on port 3000.

## API Endpoints

All endpoints are prefixed with `/api/v3/app`.

### Get Event by ID

- **GET** `/events?id={event_id}`
- Returns the event with the specified ID.

### Get Latest Events

- **GET** `/events?type=latest&limit={limit}&page={page}`
- Returns paginated list of latest events.
- Default limit: 5, page: 1

### Create Event

- **POST** `/events`
- Form data: uid, name, tagline, schedule, description, moderator, category, sub_category, rigor_rank, image (file)
- Returns: { event_id: insertedId }

### Update Event

- **PUT** `/events/{id}`
- Form data: Same as create, optional image
- Returns: { message: "Event updated successfully" }

### Delete Event

- **DELETE** `/events/{id}`
- Returns: { message: "Event deleted successfully" }

## Database

- Database: eventsDB
- Collection: events
- Event Schema:
  - type: "event"
  - uid: Number
  - name: String
  - tagline: String
  - schedule: Date
  - description: String
  - moderator: String
  - category: String
  - sub_category: String
  - rigor_rank: Number
  - attendees: Array
  - files: { image: String }
  - createdAt: Date

## Static Files

Uploaded images are served from `/uploads` path.

This README was updated as part of a task from DeepThought CultureTech Ventures Private Limited.
