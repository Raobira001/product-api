# Product CRUD API

## Description
This project is a REST API for managing products, built with **Node.js** and **Express.js**. You can create, view, update and delete products. Data is kept in memory, so it resets when the server restarts.

## Features
- Create, read, update and delete products
- Automatic numeric IDs
- Checks that names and prices are valid

## Getting Started
You need [Node.js](https://nodejs.org) 18 or newer.

    npm install
    npm start

The server runs on `http://localhost:3000`.

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | `/products` | Create a product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get one product |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Testing with PowerShell
Keep the server running and open a second terminal.

    Invoke-RestMethod -Method Post -Uri http://localhost:3000/products -ContentType "application/json" -Body '{"name":"Rice","price":5000}'
    Invoke-RestMethod -Uri http://localhost:3000/products
    Invoke-RestMethod -Uri http://localhost:3000/products/1
    Invoke-RestMethod -Method Put -Uri http://localhost:3000/products/1 -ContentType "application/json" -Body '{"price":6000}'
    Invoke-RestMethod -Method Delete -Uri http://localhost:3000/products/1

You can also send the same requests with Postman.

Example body: `{ "name": "Rice", "price": 5000 }`
