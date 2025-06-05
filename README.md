# Task Manager API

A simple REST API for managing tasks using Node.js and Express with in-memory storage.

## Features

- Create, read, update, and delete tasks
- no Database
- RESTful design principles

## Getting Started

### Prerequisites
- Node.js (v14+)
- npm (comes with Node.js)

### Installation
1. Clone the repository:
```bash
git clone https://github.com/yourusername/task-api.git
cd task-api
2. Install Dependencies
  npm install
3.Start the server
   node server.js
The API will be running at http://localhost:3000
2.API Endpoints
Method	Endpoint	Description
GET	/api/tasks	Get all tasks
POST	/api/tasks	Create a new task
PUT	/api/tasks/:id	Update an existing task
DELETE	/api/tasks/:id	Delete a task