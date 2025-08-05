# Iced Footwear - E-commerce Platform

A complete e-commerce shoe ordering platform built with React.js, Node.js, Express.js, MongoDB, and Flutterwave payment integration.

## Features

- User authentication and authorization
- Product catalog with search and filtering
- Shopping cart functionality
- Secure checkout with Flutterwave payment integration
- Order tracking and management
- Admin dashboard
- Responsive design
- User reviews and ratings
- Wishlist functionality

## Tech Stack

- **Frontend:** React.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Payment Gateway:** Flutterwave
- **Authentication:** JWT, bcrypt

## Project Structure

```
/icedfootwear
  /client         # React.js frontend
  /server         # Node.js/Express backend
  /shared         # Shared types and utilities
  /docs           # Documentation
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   # Install backend dependencies
   cd server
   npm install

   # Install frontend dependencies
   cd ../client
   npm install
   ```

3. Create environment files:
   - Create `.env` in server directory
   - Create `.env` in client directory

4. Start the development servers:
   ```bash
   # Start backend server
   cd server
   npm run dev

   # Start frontend server
   cd client
   npm start
   ```

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
FLUTTERWAVE_PUBLIC_KEY=your_flutterwave_public_key
FLUTTERWAVE_SECRET_KEY=your_flutterwave_secret_key
EMAIL_SERVICE=your_email_service
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_FLUTTERWAVE_PUBLIC_KEY=your_flutterwave_public_key
```

## License

MIT 