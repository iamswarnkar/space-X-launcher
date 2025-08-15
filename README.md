# SpaceX Launch Explorer

A polished React Native mobile app built with Expo SDK 53 and TypeScript that provides a maps-first experience for exploring SpaceX launches and launchpads.

## 🚀 Features

### Core Functionality
- **Launch List**: Infinite scrolling list of SpaceX launches with search functionality
- **Launch Details**: Comprehensive information about each mission including launchpad data
- **Maps Integration**: Interactive map showing launchpad locations with native Maps app integration
- **Location Services**: User location detection and distance calculation to launchpads
- **Pull-to-Refresh**: Real-time data updates from SpaceX API

### Maps-First Experience
- View launchpad locations on an interactive map interface
- Get directions to launchpads using native Maps apps (Apple Maps/Google Maps)
- Calculate and display distance from user's current location to launchpads
- One-tap navigation to external Maps applications

### User Experience
- Clean, modern UI with light theme
- Smooth animations and transitions
- Loading states and error handling
- Empty states with helpful messaging
- Responsive design for various screen sizes

## 🛠 Tech Stack

- **Framework**: React Native with Expo SDK 53 (Managed Workflow)
- **Language**: TypeScript
- **Navigation**: React Navigation 7 (Stack Navigator)
- **Location Services**: expo-location
- **API**: SpaceX REST API v4/v5
- **Code Quality**: ESLint + Prettier
- **Architecture**: Custom hooks, service layer, and component-based structure

## 📱 App Structure

```
src/
├── components/          # Reusable UI components
│   ├── ErrorBoundary.tsx
│   ├── LaunchItem.tsx
│   ├── LaunchpadMap.tsx
│   ├── LoadingSpinner.tsx
│   └── SearchBar.tsx
├── hooks/              # Custom React hooks
│   ├── useLocation.ts
│   └── useLaunches.ts
├── navigation/         # Navigation configuration
│   └── AppNavigator.tsx
├── screens/           # Screen components
│   ├── LaunchDetailsScreen.tsx
│   └── LaunchListScreen.tsx
├── services/          # API and external services
│   └── spacexApi.ts
├── types/             # TypeScript type definitions
│   ├── navigation.ts
│   └── spacex.ts
└── utils/             # Utility functions
    ├── formatters.ts
    └── maps.ts
```

## 🗺️ Maps Implementation

### Libraries Used
- **expo-location**: For requesting location permissions and getting user's current location
- **React Native Linking**: For opening native Maps applications
- **Custom Maps Integration**: Fallback map interface that opens native Maps apps

### Permission Flows
1. **Location Permission Request**: App requests foreground location permission when user wants to see distance to launchpad
2. **Permission Handling**: Graceful handling of denied permissions with clear user messaging
3. **Fallback Behavior**: App remains functional even without location permissions

### Maps Integration Features
- **Native Maps Integration**: Opens Apple Maps on iOS, Google Maps on Android
- **Directions**: Direct navigation to launchpad locations
- **Distance Calculation**: Haversine formula for accurate distance calculation
- **Error Handling**: Comprehensive error handling for Maps app availability

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Emulator (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd spacex-launch-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on physical device

### Development Scripts

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web (limited functionality)
npm run web

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

## 📊 API Integration

### SpaceX API Endpoints
- **Launches**: `https://api.spacexdata.com/v5/launches` - Paginated launch data
- **Launchpads**: `https://api.spacexdata.com/v4/launchpads/:id` - Detailed launchpad information

### Data Flow
1. **Launch List**: Fetches launches with pagination and enriches with launchpad data
2. **Search**: Client-side filtering by mission name, launchpad, and other criteria
3. **Caching**: Intelligent caching to minimize API calls and improve performance
4. **Error Handling**: Robust error handling with retry mechanisms

## 🎨 Design System

### Color Palette
- **Primary Blue**: #007AFF 
- **Success Green**: #34C759
- **Background**: #F8F8F8
- **Text Primary**: #1A1A1A
- **Text Secondary**: #666666
- **Text Tertiary**: #999999

### Typography
- **Headlines**: System font, bold, 24px
- **Subheadings**: System font, semibold, 20px
- **Body Text**: System font, regular, 16px
- **Captions**: System font, regular, 14px

### Component Design
- **Cards**: Rounded corners (12px), subtle shadows
- **Buttons**: Rounded (8px), consistent padding
- **Status Badges**: Color-coded, rounded pills
- **Search Bar**: Rounded input with search icon

## 🧪 Testing

### Manual Testing Checklist
- [✓] Launch list loads and displays correctly
- [✓] Search functionality works across different criteria
- [✓] Pull-to-refresh updates data
- [✓] Infinite scroll loads more launches
- [✓] Launch details screen shows complete information
- [✓] Map tab displays launchpad location
- [✓] Location permission flow works correctly
- [✓] Distance calculation is accurate
- [✓] Native Maps integration opens correct apps
- [✓] Error states display appropriately
- [✓] Loading states provide good UX

### Device Testing
- Test on Android devices
- Verify responsive design on different screen sizes
- Test location services on physical devices
- Verify Maps integration works with installed Maps apps

## 🚀 Deployment

### Expo Build
```bash
# Build for iOS
expo build:ios

# Build for Android
expo build:android
```

## 🔧 Configuration

### Environment Variables
No environment variables required - the app uses public SpaceX API endpoints.

### App Configuration (app.json)
```json
{
  "expo": {
    "name": "SpaceX Launch Explorer",
    "slug": "spacex-launch-explorer",
    "version": "1.0.0",
    "platforms": ["ios", "android"],
    "permissions": [
      "LOCATION"
    ]
  }
}
```

## 🐛 Known Issues & Limitations

### Current Limitations
- **Maps Display**: Uses fallback map interface instead of embedded maps due to expo-maps compatibility
- **Offline Support**: No offline caching of launch data
- **Push Notifications**: No launch notifications implemented

### Future Enhancements
- Real embedded maps with markers
- Offline data caching
- Launch countdown timers
- Push notifications for upcoming launches
- Favorite launches functionality
- Dark mode support
- Additional launch details (crew, payloads, etc.)
- Unit tests and end-to-end tests

---


## 🎥 Demo Video

[![Watch the demo](https://img.youtube.com/vi/ujR2qDC2OjQ/maxresdefault.jpg)](https://www.youtube.com/shorts/ujR2qDC2OjQ)