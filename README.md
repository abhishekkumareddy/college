# College Canteen App

A complete full-stack food ordering and management application for college canteens built using the MERN stack (MongoDB, Express.js, React, Node.js). 

## Features

- **Full-Stack MERN Application**: Robust backend API with Express and MongoDB, and a fast, modern frontend built with React and Vite.
- **User Authentication**: Secure signup and login for users.
- **Menu and Order Management**: Browse the menu, add items to the cart, and place orders seamlessly.
- **Admin Dashboard**: Dedicated admin panel to add, update, and remove menu items, as well as manage incoming orders.
- **Order Tokenization System**: Uses a unique token generation system for daily orders in the format `dd-mm-yyyy-counter` (e.g., `10-05-2026-1`), which resets automatically at the start of each day.
- **Clean UI/UX**: Designed with a user-friendly interface without unnecessary address and charge fields for a simple canteen experience.

## Project Structure

The project is divided into three main parts:
- `frontend/`: The customer-facing web application.
- `backend/`: The Node.js/Express server and MongoDB database models.
- `admin/`: The admin dashboard for managing the canteen.

## Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/) installed and running locally or a MongoDB URI.

## How to Run the Project

You will need to start three separate development servers for the application to work completely.

### 1. Run the Backend Server

Navigate to the `backend` directory, install dependencies, and start the server:

```bash
cd backend
npm install
npm run server
```

*Note: Ensure you have your `.env` file configured in the backend directory with necessary database variables.*

### 2. Run the Frontend Application

Open a new terminal, navigate to the `frontend` directory, install dependencies, and start the Vite development server:

```bash
cd frontend
npm install
npm run dev
```

### 3. Run the Admin Dashboard

Open another terminal, navigate to the `admin` directory, install dependencies, and start the Vite development server:

```bash
cd admin
npm install
npm run dev
```

## Contributing

Feel free to fork the repository and submit pull requests for any improvements or features.
