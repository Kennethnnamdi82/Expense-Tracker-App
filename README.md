# Expense Tracker App

A full-stack MERN (MongoDB, Express, React, Node.js) application for tracking and managing personal expenses with analytics and category management.

## Features

- 🔐 **User Authentication** - JWT-based secure authentication with bcryptjs password hashing
- 💰 **Expense Management** - Create, read, update, and delete expenses
- 📁 **Category Management** - Create custom categories with color coding and icons
- 📊 **Analytics Dashboard** - Real-time expense analytics with charts and trends
- 👥 **Admin Panel** - User management and system-wide analytics (admin only)
- 🌙 **Dark Mode** - Full dark mode support
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ✨ **Modern UI** - Contemporary design with smooth animations and transitions

## Tech Stack

### Frontend

- React 18
- Vite (bundler)
- Tailwind CSS 3.3
- Recharts (data visualization)
- Lucide React (icons)
- React Router v6
- Axios (API client)

### Backend

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (authentication)
- bcryptjs (password hashing)
- express-validator (input validation)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud Atlas)
- Git

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/YOUR-USERNAME/expense-tracker-app.git
cd expense-tracker-app
```

2. **Setup Backend**

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

3. **Setup Frontend**

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The application will be available at `http://localhost:3000`

## Environment Variables

### Backend (.env)

```
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

### Frontend (.env)

```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Project Structure

```
EXPENSE TRACKER APP/
├── backend/
│   ├── config/          # Database configuration
│   ├── models/          # Mongoose schemas
│   ├── controllers/     # Business logic
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth & validation
│   ├── server.js        # Express app
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React Context
│   │   ├── utils/       # API & utilities
│   │   ├── App.jsx      # Main app
│   │   └── index.css    # Global styles
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Expenses

- `GET /api/expenses` - Get all user expenses
- `POST /api/expenses` - Create expense
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

### Categories

- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Analytics

- `GET /api/analytics/dashboard/summary` - Get dashboard summary
- `GET /api/analytics/category` - Get category breakdown
- `GET /api/analytics/yearly` - Get yearly trends

### Admin

- `GET /api/admin` - Get all users (admin only)
- `PUT /api/admin/users/:id` - Update user role
- `DELETE /api/admin/users/:id` - Delete user

## Available Scripts

### Backend

```bash
npm run dev      # Run development server with nodemon
npm start        # Run production server
npm run seed     # Seed database with test data
```

### Frontend

```bash
npm run dev      # Run development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Default Test Credentials

After running the seed script:

- **Admin**: admin@test.com / admin123
- **User 1**: john@test.com / john123
- **User 2**: jane@test.com / jane123

## Features in Detail

### Dashboard

- Monthly expense summary
- Expense trends (up/down indicators)
- Category breakdown pie chart
- Yearly trend line chart
- Month navigation

### Expense Management

- Add/edit/delete expenses
- Filter by month, year, and category
- Pagination support
- Search functionality

### Category Management

- Create custom categories
- Color picker for category colors
- Icon selection
- Edit and delete categories

### Admin Panel

- User statistics
- User management (change roles, suspend)
- View all system expenses
- System-wide analytics

## Design Highlights

- **Modern UI** - Clean, contemporary design with proper visual hierarchy
- **Enhanced Cards** - Better shadows, spacing, and hover effects
- **Responsive Design** - Perfect on mobile, tablet, and desktop
- **Dark Mode** - Full dark mode support
- **Micro-interactions** - Smooth transitions and animations
- **Accessibility** - Touch-friendly with proper focus states

## Database Models

### User

- Unique email
- Hashed password (bcryptjs)
- Role (user/admin)
- Active status

### Expense

- Amount
- Description
- Category reference
- Date with month/year
- User reference

### Category

- Name
- Color (hex)
- Icon
- User reference (null for default categories)

## Contributing

Feel free to fork the repository and submit pull requests for any improvements.

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository.

---

Built with ❤️ using MERN stack
