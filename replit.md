# NetLearn - Interactive Networking Education Platform

## Overview
NetLearn is an educational web application designed to help college students master computer networking concepts through interactive visualizations, hands-on simulations, and clear explanations. The platform covers essential networking topics including TCP/UDP protocols, congestion control algorithms, reverse proxies, and network flow.

## Purpose
Provide an engaging, visual learning experience that makes complex networking concepts accessible to students through interactive demonstrations and real-time simulations.

## Project Architecture

### Technology Stack
- **Frontend**: React with TypeScript, Wouter for routing, Tailwind CSS
- **Backend**: Express.js with TypeScript
- **Storage**: In-memory storage (MemStorage)
- **UI Components**: Shadcn UI with Radix primitives
- **Fonts**: Inter (primary), JetBrains Mono (code)
- **State Management**: TanStack Query (React Query)

### Key Features Implemented

#### 1. Homepage
- Overview of all learning topics
- Interactive topic cards with difficulty badges
- Quick start navigation
- Responsive grid layout

#### 2. TCP & UDP Protocols Page
- Interactive packet transmission visualization
- Real-time comparison between TCP and UDP
- Feature comparison table
- Animated packet flow with acknowledgment/loss states

#### 3. Congestion Control Simulator
- Multiple algorithm support (Slow Start, AIMD, TCP Cubic)
- Real-time congestion window graphing
- Configurable threshold and packet loss simulation
- Visual representation of window growth/reduction

#### 4. Reverse Proxy Page
- Traffic flow visualization
- Load balancing demonstration
- Benefits and use cases
- Example Nginx configuration

#### 5. Network Flow & Traffic Page
- Packet journey visualization through multiple hops
- Routing concepts and IP addressing
- Routing table examples
- Network metrics display

### Directory Structure
```
client/
  src/
    components/
      ui/              # Shadcn UI components
      app-sidebar.tsx  # Navigation sidebar
      ThemeToggle.tsx  # Dark/light mode toggle
    pages/
      HomePage.tsx
      TCPUDPPage.tsx
      CongestionControlPage.tsx
      ReverseProxyPage.tsx
      NetworkFlowPage.tsx
      not-found.tsx
    App.tsx           # Main app with routing
    index.css         # Global styles and theme
server/
  routes.ts          # API routes
  storage.ts         # Storage interface
  index.ts           # Server entry point
shared/
  schema.ts          # Data models and types
```

### Design System
- **Primary Color**: Blue (217 91% 48%) - professional, trustworthy
- **Typography**: Inter for UI, JetBrains Mono for code
- **Spacing**: Consistent 4/6/8/12/16 Tailwind units
- **Components**: Shadcn UI with custom theme
- **Dark Mode**: Full support with theme toggle

### Data Models

#### Topics
- id: Unique identifier
- title: Topic name
- description: Brief overview
- icon: Icon identifier
- order: Display order

#### Lessons
- id: Unique identifier
- topicId: Parent topic reference
- title: Lesson name
- description: Overview
- content: Lesson content
- estimatedMinutes: Time estimate
- order: Sequence number
- difficulty: Beginner/Intermediate/Advanced

#### UserProgress
- id: Auto-generated UUID
- lessonId: Lesson reference
- completed: Boolean status
- lastAccessed: Timestamp

### Interactive Features

1. **TCP/UDP Visualization**
   - Play/pause packet transmission
   - Visual acknowledgment system
   - Packet loss simulation for UDP
   - Protocol switching

2. **Congestion Control**
   - Algorithm selection
   - Real-time window size graphing
   - Threshold visualization
   - Simulated packet loss events

3. **Reverse Proxy**
   - Animated request routing
   - Multi-server load balancing
   - Configuration examples

4. **Network Flow**
   - Hop-by-hop packet animation
   - Routing table demonstrations
   - IP addressing guides

### Accessibility
- Semantic HTML throughout
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast color scheme
- Test IDs for all interactive elements

### Responsive Design
- Mobile-first approach
- Collapsible sidebar on mobile
- Responsive grid layouts
- Touch-friendly controls

## Running the Application
The application uses a single workflow "Start application" which runs `npm run dev`. This starts both the Express backend and Vite frontend on the same port.

## Recent Changes (Current Session)
- Created complete data schema for topics, lessons, and progress tracking
- Implemented all main educational pages with interactive visualizations
- Built sidebar navigation system
- Added dark mode support with theme toggle
- Created responsive layouts for all pages
- Implemented animated visualizations for networking concepts

## User Preferences
- Educational focus on clarity and interactivity
- Visual learning through diagrams and animations
- Professional, modern design aesthetic
- Comprehensive coverage of networking fundamentals
