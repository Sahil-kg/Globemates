# GlobeMates - Travel Companion Platform

A modern travel companion platform built with React and Vite that connects travelers for group adventures.

## 🚀 Quick Start

### Prerequisites

- Node.js (v14.0.0 or higher)
- npm or yarn
- Backend server running on port 5000 (see backend directory)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
globemates/
├── src/
│   ├── components/       # Reusable React components
│   │   ├── Header.jsx
│   │   ├── Chatbot.jsx
│   │   └── ProtectedRoute.jsx
│   ├── contexts/         # React Context providers
│   │   ├── AuthContext.jsx
│   │   └── ThemeContext.jsx
│   ├── pages/           # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Map.jsx
│   │   └── Profile.jsx
│   ├── App.jsx          # Main app component with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── backend/             # Backend API server
├── public/              # Static assets
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies and scripts
```

## 🔧 Configuration

### Backend API

The frontend expects the backend to be running on `http://localhost:5000`. The Vite dev server is configured to proxy API requests to the backend.

To start the backend:
```bash
cd backend
npm install
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory if you need to customize:

```env
VITE_API_URL=http://localhost:5000
```

## 🎨 Features

- ✅ React 18 with Hooks
- ✅ React Router for navigation
- ✅ Tailwind CSS for styling
- ✅ Dark mode support
- ✅ Authentication system
- ✅ Protected routes
- ✅ Leaflet maps integration
- ✅ AI Chatbot (Vaasi)
- ✅ Responsive design

## 📦 Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Leaflet** - Interactive maps
- **React Leaflet** - React wrapper for Leaflet

## 🛠️ Development

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add a route in `src/App.jsx`

### Adding New Components

1. Create component in `src/components/`
2. Import and use in your pages

### Styling

- Use Tailwind CSS classes for styling
- Custom styles go in `src/index.css`
- Dark mode is handled via the `dark` class

## 🚢 Production Build

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Preview the production build:**
   ```bash
   npm run preview
   ```

3. **Deploy:**
   The `dist` folder contains the production-ready files that can be deployed to any static hosting service.

## 📝 Notes

- The app uses React Context for state management (auth, theme)
- Protected routes require authentication
- Maps use OpenStreetMap and support dark mode
- Chatbot integrates with backend API at `/api/chatbot/chat`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License
