# School Management API

## Tech Stack

- NestJS
- Prisma
- SQLite
- Swagger

## Installation

npm install

## Environment Variables

Create a .env file:

DATABASE_URL="file:./database/dev.db"

## Run Migrations

npx prisma migrate dev

## Start the Server

npm run dev

## API Documentation

http://localhost:5000/api/v1/docs

## Endpoints

POST /students
GET /students
GET /students/:id
PATCH /students/:id
DELETE /students/:id
