# PawWalkers - Dog Walker Booking Platform

A modern, responsive web application that connects dog owners with trusted local dog walkers. Built with React, Express, and a clean, user-friendly interface.

## 🐕 Features

### For Dog Owners
- **Walker Discovery**: Browse and search for dog walkers in your area
- **Detailed Profiles**: View walker experience, ratings, and specialties
- **Easy Booking**: Schedule walks with date/time selection and dog details
- **Training Resources**: Access expert dog training tips and guides
- **Mobile-Friendly**: Fully responsive design for all devices

### For Dog Walkers
- **Profile Management**: Showcase experience and availability
- **Service Areas**: Define your coverage zones
- **Booking Management**: Manage incoming walk requests
- **Rating System**: Build reputation through customer reviews

## 🛠️ Tech Stack

### Frontend
- **React** - Modern UI framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Wouter** - Lightweight routing
- **TanStack Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Shadcn/ui** - Beautiful UI components

### Backend
- **Express.js** - Web framework
- **TypeScript** - Server-side type safety
- **Drizzle ORM** - Database toolkit
- **In-memory Storage** - For development/demo

### Development Tools
- **Vite** - Fast build tool
- **ESBuild** - Fast bundling
- **PostCSS** - CSS processing

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pawwalkers
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5000`

## 📁 Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page-level components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility functions
│   │   └── main.tsx        # App entry point
│   └── index.html
├── server/                 # Backend Express application
│   ├── routes.ts           # API route definitions
│   ├── storage.ts          # Data storage layer
│   ├── index.ts            # Server entry point
│   └── vite.ts             # Vite integration
├── shared/                 # Shared types and schemas
│   └── schema.ts           # Database schema and types
└── package.json
```

## 🎯 Key Features Explained

### Walker Discovery
- Grid layout with walker profiles
- Availability status indicators
- Rating and review system
- Service area filtering

### Booking System
- Step-by-step booking flow
- Date and time selection
- Dog information collection
- Price calculation
- Booking confirmation with details

### Training Tips
- Categorized training articles
- Read time estimates
- Responsive card layout
- Individual article pages
- Expert advice content

### Mobile Optimization
- Touch-friendly interface
- Responsive grid layouts
- Mobile navigation menu
- Optimized text sizing
- Proper content wrapping

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Organization

- **Components**: Reusable UI elements in `/client/src/components`
- **Pages**: Route-level components in `/client/src/pages`
- **API Routes**: Backend endpoints in `/server/routes.ts`
- **Data Models**: Shared schemas in `/shared/schema.ts`

### Styling Guidelines

- Uses Tailwind CSS for styling
- Responsive design with mobile-first approach
- Consistent color scheme and typography
- Accessible components with proper contrast

## 📱 Mobile Responsiveness

The application is fully optimized for mobile devices:

- **Responsive Grids**: Adapts from 1 column on mobile to 3 columns on desktop
- **Touch Targets**: Minimum 44px touch targets for better usability
- **Mobile Navigation**: Slide-out menu for smaller screens
- **Optimized Forms**: Mobile-friendly form inputs and validation
- **Text Wrapping**: Proper content wrapping to prevent overflow

## 🎨 Design System

### Colors
- Primary: Blue (#3B82F6)
- Secondary: Green (#10B981)
- Accent: Amber (#F59E0B)
- Neutral: Gray scale

### Typography
- Headings: Bold, clear hierarchy
- Body text: Readable font sizes
- Mobile: Optimized text sizes for smaller screens

### Components
- Cards with hover effects
- Buttons with consistent styling
- Form inputs with validation states
- Badges for status indicators

## 📝 API Endpoints

### Walkers
- `GET /api/walkers` - List all walkers
- `GET /api/walkers/:id` - Get walker details

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:id` - Get booking details

### Training Tips
- `GET /api/training-tips` - List all training tips

### Reviews
- `GET /api/reviews/walker/:id` - Get walker reviews

## 🌟 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🤝 Support

For support or questions, please open an issue in the repository.

---

**PawWalkers** - Connecting dogs with their perfect walking companions! 🐾