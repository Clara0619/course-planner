# UQ Course Planner – Intelligent Course Planning System

An intelligent course planning platform built with React + TypeScript + Vite, designed for University of Queensland students.
It provides personalized course recommendations, study path planning, and career development guidance.

## Core Features

- Intelligent Course Recommendation – Personalized algorithm based on user profile
- Study Path Planning – Drag-and-drop course arrangement with conflict detection
- Career Skill Mapping – Analyze skill gaps and suggest relevant courses
- Course Exploration – Rich course information browsing, filtering, and visual workload distribution
- Add Comments – View and add detailed course feedback and reviews
- User Profile Management – Track learning preferences and academic progress
- User Reward System – Incentive mechanism to boost user engagement and retention

## Tech Stack

- Frontend: React 18 + TypeScript + Vite
- Styling: Tailwind CSS + Radix UI component library
- Visualization: Recharts
- Development Tools: ESLint + Prettier + PostCSS
- Icons: Lucide React

## Project Structure

```
demo/
├── src/
│   ├── components/           # React components
│   │   ├── ui/               # Basic UI component library
│   │   ├── SmartRecommendations.tsx   # Smart recommendations
│   │   ├── CourseExplorer.tsx         # Course exploration
│   │   ├── PathPlanner.tsx            # Path planning
│   │   ├── CareerMapper.tsx           # Career mapping
│   │   └── UserProfile.tsx            # User profile
│   ├── lib/                 # Core business logic
│   │   ├── mockData.ts      # Mock data
│   │   ├── allocator.ts     # Time allocation algorithm
│   │   ├── validation.ts    # Data validation
│   │   └── storage.ts       # Local storage
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Configuration Files

### Vite (vite.config.ts)

- Dev Server: Port 8080, auto-open browser
- Build Optimization: Code splitting for React, UI components, icons, and charts
- Production Optimization: Terser compression, remove console and debugger
- Alias: @/ → src/

### TypeScript (tsconfig.json)

- Target: ES2020
- Module System: ESNext
- JSX Mode: React-jsx
- Strict Mode: Enabled
- Path Alias: @/* → ./src/*

### Tailwind CSS (tailwind.config.js)

- Content Paths: Scans index.html and all .jsx/.tsx files
- Theme Extension: Custom color and border-radius system
- Color System: HSL-based variables with dark mode support
- Radius System: lg / md / sm levels

## Core Algorithms

### Intelligent Recommendation Algorithm (Multi-dimensional Scoring)

| Factor               | Weight      | Description                       |
| -------------------- | ----------- | --------------------------------- |
| Core Course Priority | 50 pts      | Required courses for major        |
| Interest Matching    | 5 pts/match | Based on user interests           |
| Year Suitability     | 15 pts      | Matches current study year        |
| Workload Fit         | 8 pts       | Matches student’s capacity        |
| Learning Preference  | 10 pts      | Theory vs. practice balance       |
| Career Impact        | 12 pts      | High-value career-related courses |

### Time Allocation Algorithm (Three Strategies)

- balanced – Balanced distribution + random perturbation
- credit-weighted – Based on credit weight
- difficulty-weighted – Based on difficulty level

## Quick Start

### Installation

```bash
cd demo
npm install
```

### Start Dev Server

```bash
npm run dev
# Visit http://localhost:8080
```

### Build Production Version

```bash
npm run build      # Build
npm run preview    # Preview
npm run lint       # Lint code
```

## Data Structures

### Course (Course)

```typescript
code: string              // Course code
name: string              // Course name
credits: number           // Credit units
prerequisites: string[]   // Prerequisite courses
offeringSemesters         // Offered semesters
peerData                  // Peer feedback data
skills                    // Skill tags
impactIndex               // Career impact index
```

### User Profile (UserProfile)

```typescript
email                     // Email
studentId                 // Student ID
degree                    // Degree name
currentYear               // Current study year
weeklyCapacity            // Weekly study hours
interests                 // Areas of interest
completedCourses          // Completed courses
```

## UI Components

### Core Components

Button, Card, Badge, Progress, Tabs, Select, Input, Switch

### Featured Components

- AssessmentVisualization – Visualize assessment composition
- SkillGapRadar – Skill gap radar chart
- DragDropPath – Drag-and-drop path planner
- PathConflictAlert – Conflict warning system

## Development Guidelines

- TypeScript strict mode
- Functional components + Hooks
- Tailwind CSS styling
- ESLint code linting
- Commit message convention: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`

## Performance Optimization

- Code Splitting: React.lazy() lazy loading
- Caching Strategy: LocalStorage caching
- Rendering Optimization: useMemo & useCallback
- Build Optimization: Vite automatic splitting and compression

## Deployment

Built files are located in the build/ directory and can be deployed on any static hosting service.

---

**UQ Course Planner** – Make study planning smarter
