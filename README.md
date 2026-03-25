Project Tracker UI

🚀 Setup

npm install
npm run dev
🧠 State Management

I used Zustand for global state management because it is lightweight, simple, and avoids boilerplate compared to Redux. It ensures all views (Kanban, List, Timeline) share the same state instantly without re-fetching.

⚡ Virtual Scrolling (Approach)

Due to time constraints, a full virtual scrolling implementation was not completed. The intended approach is to render only visible rows using scroll position, calculating start and end indexes, and adding buffer rows to avoid flickering.

🎯 Drag and Drop

Custom drag-and-drop was implemented using native browser drag events. Task ID is transferred using dataTransfer, and drop updates the task status in global state.

💡 Hardest Problem

Handling drag-and-drop without libraries while maintaining correct state updates across views was the most challenging part. Managing consistent UI updates across all views required careful state design.

🔧 Future Improvements
Full virtual scrolling implementation
Drag placeholder with smooth animation
Real-time collaboration indicators
URL-based filters
