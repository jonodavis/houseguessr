# HouseGuessr Development Plan

A client-side game where players guess New Zealand house prices based on images, details, and location. Players get 5 rounds per game with scoring based on accuracy. Game state is managed entirely in the frontend with no backend persistence.

## Phase 1: Database & Infrastructure Setup

### 1.1 Database Configuration

- [ ] Install and configure Turso DB
- [ ] Set up Drizzle ORM
- [ ] Create database connection utilities
- [ ] Set up environment variables for database credentials

### 1.2 Database Schema Design

- [ ] Create `houses` table schema
  - id (primary key)
  - address
  - suburb
  - city
  - region
  - price (actual selling price)
  - bedrooms
  - bathrooms
  - land_size
  - floor_area
  - property_type
  - year_built
  - created_at
  - updated_at
- [ ] Create `house_images` table schema
  - id (primary key)
  - house_id (foreign key)
  - image_url
  - image_order
  - alt_text

### 1.3 Database Migrations

- [ ] Create migration files using Drizzle
- [ ] Run initial migrations
- [ ] Create seed data with sample houses

## Phase 2: Core Game Logic

### 2.1 Scoring System

- [ ] Implement scoring algorithm based on guess accuracy
- [ ] Define point ranges (e.g., exact guess = 5000 points, within 5% = 4000 points, etc.)
- [ ] Create utility functions for score calculation

### 2.2 Game State Management

- [ ] Create client-side game session management (React state)
- [ ] Implement round progression logic
- [ ] Handle game completion and scoring
- [ ] Manage game state in browser memory only

### 2.3 House Selection Logic

- [ ] Server-side function to select 5 random houses for a game
- [ ] Ensure no duplicate houses in same game
- [ ] Pre-fetch house data on game start using Server Components

## Phase 3: Data Fetching with Server Components

### 3.1 Server Component Data Functions

- [ ] Create `getRandomHouses()` function for server components
- [ ] Create `getHouseById(id)` function for server components
- [ ] Create `getHouseImages(houseId)` function for server components
- [ ] Implement database queries using Drizzle in server components

## Phase 4: Frontend Components

### 4.1 Game Flow Components

- [ ] Welcome/Start Game component (Server Component)
- [ ] Game Container component (Client Component for state management)
- [ ] Game Round component (Client Component)
  - House image carousel
  - House details display
  - Price guess input
  - Submit guess button
- [ ] Round Results component (Client Component)
  - Show actual price vs guess
  - Display points earned
  - Progress indicator (round X of 5)
- [ ] Final Results component (Client Component)
  - Total score display
  - Breakdown by round
  - Play again button

### 4.2 UI Components

- [ ] Image carousel for house photos
- [ ] Price input with NZ currency formatting
- [ ] Progress bar for game rounds
- [ ] Score display component
- [ ] Loading states and error handling

### 4.3 Responsive Design

- [ ] Mobile-first responsive design
- [ ] Touch-friendly controls
- [ ] Optimized image loading for mobile

## Phase 5: Game Pages & Routing

### 5.1 Page Structure

- [ ] Home page (`/`) - Server Component that fetches initial house data
- [ ] Client Components for interactive game state management
- [ ] Hybrid approach: Server Components for data, Client Components for interactivity

### 5.2 Navigation & UX

- [ ] Client-side state management
- [ ] Handle browser refresh (game reset)
- [ ] Simple single-page flow

## Phase 6: Data & Content Management

### 6.1 House Data Collection

- [ ] Define data sources for NZ house prices
- [ ] Create data import utilities
- [ ] Implement image storage solution (local/cloud)
- [ ] Create admin interface for managing houses (optional)

### 6.2 Image Management

- [ ] Optimize images for web delivery
- [ ] Implement lazy loading
- [ ] Add image compression
- [ ] Create fallback images

## Phase 7: Polish & Optimization

### 7.1 Performance

- [ ] Optimize database queries
- [ ] Implement caching where appropriate
- [ ] Optimize bundle size
- [ ] Add loading states

### 7.2 User Experience

- [ ] Add animations and transitions
- [ ] Implement error handling
- [ ] Add success/feedback messages
- [ ] Create help/instructions modal

### 7.3 Testing

- [ ] Unit tests for scoring logic
- [ ] Integration tests for server component data functions
- [ ] End-to-end tests for game flow
- [ ] Manual testing on mobile devices

## Phase 8: Deployment & Launch

### 8.1 Production Setup

- [ ] Configure production database
- [ ] Set up deployment pipeline
- [ ] Configure environment variables
- [ ] Set up monitoring/analytics

### 8.2 Launch Preparation

- [ ] Performance testing
- [ ] Security review
- [ ] Final QA testing
- [ ] Documentation updates

## Technical Stack Summary

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: React Server Components with Next.js 15
- **Database**: Turso (SQLite)
- **ORM**: Drizzle
- **Deployment**: Vercel (recommended)

## Development Dependencies to Add

- `@libsql/client` - Turso client
- `drizzle-orm` - ORM
- `drizzle-kit` - Migration tools
- `@types/node` - Already included
- Additional UI libraries as needed (e.g., `lucide-react` for icons)
