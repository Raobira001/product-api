# Product CRUD API

Express.js API using in-memory storage.

## Run
    npm install
    npm start

## Endpoints
| Method | URL | Action |
|---|---|---|
| POST | /products | Create |
| GET | /products | Get all |
| GET | /products/:id | Get one |
| PUT | /products/:id | Update |
| DELETE | /products/:id | Delete |

Example body: `{ "name": "Rice", "price": 5000 }`
