# Design Guidelines: Interactive Networking Education Platform

## Design Approach
**Hybrid Educational Approach** - Combining Material Design's clarity with modern interactive learning platforms (Brilliant.org, Codecademy inspiration). Focus on information clarity, visual learning through diagrams, and hands-on interaction.

## Typography System
- **Primary Font**: Inter (Google Fonts) - Clean, technical readability
- **Code Font**: JetBrains Mono - For code snippets and technical examples
- **Hierarchy**:
  - Page Titles: text-4xl font-bold (40px)
  - Section Headers: text-2xl font-semibold (24px)
  - Body Text: text-base (16px)
  - Code/Technical: text-sm font-mono (14px)
  - Labels/Captions: text-xs (12px)

## Layout System
**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16 (as in p-4, gap-8, mb-12, py-16)
- Consistent section padding: py-12 to py-16
- Component spacing: gap-6 to gap-8
- Container max-width: max-w-7xl for content areas
- Interactive panels: max-w-4xl for focused learning modules

## Core Components

### Navigation
- Sticky top navigation with topic categories (Protocols, Congestion Control, Proxies, Network Architecture)
- Left sidebar for lesson navigation within each topic (collapsible on mobile)
- Breadcrumb trail showing learning path position

### Hero Section
Simple, focused header without large imagery - prioritize immediate access to learning content:
- Centered headline: "Master Computer Networking Concepts"
- Brief value proposition (1-2 lines)
- Quick topic navigation cards (4 main categories in 2x2 grid on desktop)
- Search functionality for finding specific topics

### Interactive Learning Modules
- **Protocol Visualizers**: Split-screen layout (concept explanation left, animated visualization right)
- **Simulators**: Full-width interactive canvas with control panel sidebar
- **Code Sandbox**: Monaco Editor-style environment with run button and output console below
- **Diagrams**: Large, clear network diagrams with labeled components and flow indicators

### Content Cards
- Lesson cards: Elevated with subtle shadow, icon + title + brief description + "Start Lesson" CTA
- Concept cards: Border-only style for lighter visual weight in dense information areas
- Progress indicators on completed lessons

### Educational Elements
- **Step-by-step walkthroughs**: Numbered steps with accompanying visuals
- **Code blocks**: Syntax-highlighted with copy button in top-right corner
- **Callout boxes**: Info (blue accent), Warning (amber), Tip (green), Technical Detail (gray)
- **Comparison tables**: Side-by-side TCP vs UDP, algorithm comparisons
- **Quiz components**: Multiple choice with instant feedback

### Interactive Visualization Panels
- Clean white/neutral background for diagram clarity
- Playback controls (play, pause, step-forward, reset) for animations
- Speed slider for controlling animation pace
- Legend/key for color-coded elements
- Real-time metrics display (packet count, latency, throughput)

## Page Structures

### Homepage
- Minimal hero with search and topic cards
- "Start Learning" pathway recommendations
- Recently accessed lessons
- Progress overview dashboard

### Topic Landing Pages
- Topic overview with key concepts list
- Organized lesson grid (3 columns desktop, 1 column mobile)
- Prerequisite indicators
- Estimated time per lesson

### Lesson Pages
- Two-column layout: Content left (max-w-prose), Interactive demo right
- Sticky progress sidebar showing lesson steps
- "Previous/Next" navigation at bottom
- Related lessons suggestions

### Simulator/Sandbox Pages
- Full-width interactive area
- Collapsible control panel
- Settings/configuration drawer
- Export/share functionality

## Icons
**Heroicons** (via CDN) for UI elements and topic icons:
- Network topology icons for navigation
- Play/pause controls for simulations
- Educational indicators (lightbulb for tips, alert for warnings)
- Navigation arrows and checkmarks for progress

## Animations
**Minimal and purposeful** - Reserved exclusively for educational value:
- Protocol packet flow animations in visualizers
- Congestion window growth/shrinkage demonstrations
- Traffic routing through proxy visualization
- Smooth transitions between lesson steps (300ms ease-in-out)
- No decorative animations - every animation teaches a concept

## Images
**Diagram-First Approach** - Technical diagrams, not photography:
- Network topology diagrams (custom SVG or canvas-rendered)
- Protocol stack visualizations
- Flowcharts for algorithms
- Architecture diagrams for reverse proxy concepts
No hero images - immediate focus on learning content

## Accessibility
- High contrast for diagram elements
- Keyboard navigation for all interactive simulations
- Screen reader descriptions for visual network flows
- Pause/stop controls for all animations
- Text alternatives for all diagrams
- Consistent form styling throughout including code editors and input controls

## Responsive Behavior
- Desktop: Side-by-side content + interactive panels
- Tablet: Stacked with full-width interactive elements
- Mobile: Single column, collapsible interactive sections, sticky controls at bottom

This design prioritizes learning effectiveness through clarity, interactivity, and visual demonstration of complex networking concepts.