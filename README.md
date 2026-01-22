# Event Management Dashboard

A modern, full-featured event management application built with React and Vite. This dashboard provides a comprehensive interface for managing events, tracking payments, and monitoring key metrics through an intuitive and responsive user interface.

## Features

- **Authentication & Authorization**: Secure login system with protected routes to ensure only authenticated users can access the dashboard
- **Dashboard Overview**: Real-time statistics and recent activities display for quick insights
- **Event Management**: Full CRUD operations (Create, Read, Update, Delete) for managing events
- **Event Analytics**: Track event metrics including tickets sold and event status
- **Payment Tracking**: Monitor and manage payment information
- **User Profile**: User profile management and settings
- **Responsive Design**: Fully responsive UI that works seamlessly on desktop, tablet, and mobile devices
- **Sidebar Navigation**: Easy-to-use navigation menu for accessing different sections
- **Mock Data**: Pre-populated with mock data for development and testing

## Tech Stack

- **Frontend Framework**: React 18.3.1
- **Routing**: React Router DOM 7.12.0
- **Build Tool**: Vite with Rolldown
- **Styling**: CSS with component-scoped styling
- **Linting**: ESLint 9.39.1
- **JavaScript Version**: ES6+ Modules

## Project Structure

```

event-dashboard/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Cards.jsx        # Statistics cards component
│   │   ├── EventModal.jsx   # Event creation/editing modal
│   │   ├── Modal.jsx        # Base modal component
│   │   ├── ProtectedRoute.jsx # Route protection wrapper
│   │   ├── Sidebar.jsx      # Navigation sidebar
│   │   ├── Table.jsx        # Data table component
│   │   ├── TopBar.jsx       # Top navigation bar
│   │   └── *.css            # Component-specific styles
│   ├── data/
│   │   └── mockData.js      # Mock data for development
│   ├── hooks/
│   │   └── useAuth.js       # Authentication hook
│   ├── layouts/
│   │   └── DashboardLayout.jsx # Main dashboard layout
│   ├── pages/               # Page components
│   │   ├── Dashboard.jsx    # Dashboard home page
│   │   ├── Events.jsx       # Events management page
│   │   ├── Login.jsx        # Login page
│   │   ├── Payments.jsx     # Payments page
│   │   └── Profile.jsx      # User profile page
│   ├── styles/
│   │   └── global.css       # Global styles
│   ├── App.jsx              # Main application component
│   └── main.jsx             # React entry point
├── public/                  # Static assets
├── package.json             # Project dependencies
└── vite.config.js          # Vite configuration
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory:

   ```bash
   cd event-dashboard
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Building for Production

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start the development server with hot module reloading
- `npm run build` - Build the application for production
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

## Application Flow

1. **Login Page**: Users authenticate through the login page
2. **Protected Routes**: Access to the dashboard is protected by the ProtectedRoute component
3. **Dashboard Layout**: Main layout with sidebar navigation and top bar
4. **Pages**:
   - **Dashboard**: Overview with key metrics and recent activities
   - **Events**: Manage events with add, edit, and delete capabilities
   - **Payments**: Track payment information
   - **Profile**: User profile and settings management

## Key Components

### ProtectedRoute

Wrapper component that ensures only authenticated users can access the dashboard and its sub-pages.

### EventModal

Modal component for creating and editing events with form validation and data management.

### Table

Reusable data table component for displaying event information with action buttons.

### Sidebar & TopBar

Navigation components providing access to different sections of the application.

## Authentication

The application includes a custom authentication hook (`useAuth`) that manages user authentication state. Protected routes prevent unauthorized access to the dashboard content.

## Mock Data

The application comes with pre-populated mock data in `src/data/mockData.js` including:

- Dashboard statistics
- Recent activities
- Event listings
- Payment information

This allows for immediate testing and development without requiring a backend API.

## Styling

The project uses a component-scoped CSS approach where each component has its own CSS file alongside it. Global styles are defined in `src/styles/global.css`.

## Future Enhancements

- Backend API integration for persistent data storage
- User authentication with JWT tokens
- Real-time event notifications
- Advanced event filtering and search
- Export event data to CSV/PDF
- Event calendar view
- Multi-language support
- Dark mode theme

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## Author

Created as part of a web development learning project.

---

For questions or support, please open an issue in the repository.

## Future Improvements

The following features are planned for future enhancements:

- Backend API integration for persistent data storage
- User authentication with JWT tokens
- Real-time event notifications
- Advanced event filtering and search
- Export event data to CSV/PDF
- Event calendar view
- Multi-language support
- Light mode theme
