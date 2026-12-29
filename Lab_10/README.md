# Lab 9

Course Management API using Express and MongoDB.

## API Documentation

Base URL: http://localhost:3000

- POST /courses : Add a course
- GET /courses : Get all courses
- GET /courses/:id : Get one course
- PUT /courses/:id : Update a course
- DELETE /courses/:id : Delete a course

## Run

npm install

Create a .env file with MONGO_URI.

node server.js
## Bonus: Cloud Deployment

The backend is deployed on Railway and connected
to MongoDB Atlas.

### Live API

https://webdevelopmentlabsasu-production.up.railway.app/courses

### Health Check

https://webdevelopmentlabsasu-production.up.railway.app/api/health