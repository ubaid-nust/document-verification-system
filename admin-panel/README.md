# VerifyID Admin Panel

A professional React + Vite admin panel for managing document verification users and reports.

## Features

- **Admin Authentication**: Sign up and sign in for administrators
- **Dashboard**: Overview of system statistics and metrics
- **User Management**: View registered users (coming soon)
- **Report Management**: View verification reports (coming soon)
- **Admin Profile**: View and manage admin profile information
- **Responsive Design**: Works seamlessly on desktop and tablet
- **Professional UI**: Clean and modern interface matching Flutter app design

## Tech Stack

- **Frontend**: React 18 + Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3 with CSS Variables
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```
VITE_API_BASE_URL=http://localhost:8001
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Sidebar.jsx     # Navigation sidebar
│   └── PrivateRoute.jsx # Protected route wrapper
├── pages/              # Page components
│   ├── Login.jsx       # Admin login page
│   ├── SignUp.jsx      # Admin signup page
│   ├── Dashboard.jsx   # Main dashboard
│   ├── AdminProfile.jsx # Admin profile page
│   ├── ViewUsers.jsx   # Users listing
│   └── ViewReports.jsx # Reports listing
├── services/           # API services
│   └── api.js         # Axios instance and API calls
├── context/            # React Context
│   └── AuthContext.jsx # Authentication context
├── styles/             # CSS stylesheets
│   ├── globals.css     # Global styles
│   ├── Sidebar.css     # Sidebar styles
│   ├── AuthPages.css   # Auth pages styles
│   └── Dashboard.css   # Dashboard styles
├── App.jsx            # Main App component
└── main.jsx           # Entry point
```

## API Integration

The admin panel communicates with the backend API at `http://localhost:8001`. Make sure the backend is running before using the admin panel.

### Available Endpoints

- `POST /admin/signup` - Create new admin account
- `POST /admin/login` - Login admin
- `GET /profile` - Get current user profile
- `GET /health` - Health check

## Authentication

- Uses JWT (JSON Web Tokens) for authentication
- Token is stored in localStorage
- Automatic redirect to login if token expires
- Protected routes require valid authentication

## Color Palette

- Primary Green: `#2DBD8F`
- Dark Green: `#1E9B72`
- Primary Blue: `#1A73E8`
- Background: `#F5F5F0`
- Text Dark: `#1A1A2E`
- Text Grey: `#8A8A9A`

## Future Enhancements

- User management features
- Report analytics and filtering
- Profile editing and password change
- Real-time notifications
- Export reports to PDF/Excel
- Advanced search and filtering

## Support

For issues or questions, please contact the development team.
