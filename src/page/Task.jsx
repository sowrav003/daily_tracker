import React, { useState, useEffect, useMemo } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  BookOpen, 
  Layout, 
  Rocket, 
  ChevronRight, 
  Trophy,
  BarChart3,
  Calendar,
  Clock
} from 'lucide-react';

const ROADMAP_DATA = [
  {
    week: 1,
    title: "Next.js Fundamentals",
    description: "Master the core concepts of the App Router and React Server Components.",
    days: [
      { id: 1, title: "Introduction to Next.js", tasks: ["Install Node.js & Create Next App", "Understand Project structure (app/ directory)", "Run dev server", "Edit 'Hello World' page"] },
      { id: 2, title: "File-based Routing", tasks: ["Create static routes", "Use the Link component for navigation", "Understand the 'use client' directive", "Programmatic navigation using useRouter"] },
      { id: 3, title: "Dynamic Routes", tasks: ["Create [id] folders", "Access params in Server Components", "Handle searchParams (Query strings)", "Generate static params"] },
      { id: 4, title: "Layouts & Groups", tasks: ["Create shared Root Layout", "Implement Nested layouts", "Use Route Groups (parentheses folders)", "Add metadata to specific routes"] },
      { id: 5, title: "Loading & Errors", tasks: ["Create loading.tsx files", "Implement error.tsx boundaries", "Custom 404 (not-found.tsx) pages", "Global-error.tsx usage"] },
      { id: 6, title: "Server vs Client", tasks: ["RSC vs Client Components theory", "When to use 'use client'", "Passing props across the boundary", "Serialization constraints"] },
      { id: 7, title: "Basic Data Fetching", tasks: ["Fetch data directly in Server Components", "Async/Await components", "Loading states in UI", "Handling fetch errors"] }
    ]
  },
  {
    week: 2,
    title: "Building Features",
    description: "Deep dive into APIs, forms, and practical application logic.",
    days: [
      { id: 8, title: "Route Handlers", tasks: ["Create route.ts files", "Handle GET requests", "Handle POST requests", "Understand Request/Response objects"] },
      { id: 9, title: "API Integration", tasks: ["Fetch external API data", "Map data to UI components", "Caching and Revalidation basics", "Incremental Static Regeneration (ISR)"] },
      { id: 10, title: "Forms & Mutations", tasks: ["Build a standard HTML form", "Understand Server Actions (intro)", "Form validation basics", "Updating local UI state"] },
      { id: 11, title: "Auth Basics", tasks: ["Theory of JWT/Sessions", "Conditional rendering (Logged in vs Out)", "Login UI components", "Middleware concepts"] },
      { id: 12, title: "Protecting Routes", tasks: ["Middleware-based protection", "Server-side session checking", "Redirecting unauthenticated users", "Securing API routes"] },
      { id: 13, title: "Main Project: Start", tasks: ["Define project scope (Blog/Dashboard)", "Setup Database (Vercel Postgres or MongoDB)", "Model basic data schema", "Initial UI boilerplate"] },
      { id: 14, title: "Project: Dynamic Logic", tasks: ["Implement dynamic post/item pages", "Build list view with filtering", "Add basic search functionality", "Refactor common UI components"] }
    ]
  },
  {
    week: 3,
    title: "Project and Deployment",
    description: "Polishing your application and shipping it to the world.",
    days: [
      { id: 15, title: "UI Polishing", tasks: ["Improve responsive design", "Add Skeleton loaders", "Consistent spacing and typography", "Refine navigation UX"] },
      { id: 16, title: "Error Handling", tasks: ["Robust try/catch blocks", "Graceful UI error fallbacks", "Validation error feedback", "Component modularity review"] },
      { id: 17, title: "Advanced API Routes", tasks: ["Complex query handling", "Rate limiting theory", "Dynamic API segments", "JSON response formatting"] },
      { id: 18, title: "Refactoring", tasks: ["Clean up repetitive code", "Improve TypeScript types", "Optimizing image imports", "Code splitting checks"] },
      { id: 19, title: "Advanced Auth", tasks: ["Social login (NextAuth/Clerk)", "Role-based access", "Profile pages", "Logout logic"] },
      { id: 20, title: "Production Prep", tasks: ["Run 'npm run build'", "Fix linting errors", "Environment variables setup", "SEO Optimization (Sitemap/Robots)"] },
      { id: 21, title: "Deployment", tasks: ["Connect GitHub to Vercel", "Trigger first deployment", "Configure Custom Domain", "Write a professional README"] }
    ]
  }
];

export default function App() {
  const [completedTasks, setCompletedTasks] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('nextjs-roadmap-progress');
      return saved ? JSON.parse(saved) : {};
    }
    return {};
  });

  const [activeWeek, setActiveWeek] = useState(1);

  // Save progress to local storage
  useEffect(() => {
    localStorage.setItem('nextjs-roadmap-progress', JSON.stringify(completedTasks));
  }, [completedTasks]);

  // Calculations
  const totalTasks = useMemo(() => {
    return ROADMAP_DATA.reduce((acc, week) => {
      return acc + week.days.reduce((dayAcc, day) => dayAcc + day.tasks.length, 0);
    }, 0);
  }, []);

  const finishedTasksCount = Object.values(completedTasks).filter(v => v === true).length;
  const progressPercentage = Math.round((finishedTasksCount / totalTasks) * 100);

  const toggleTask = (dayId, taskIndex) => {
    const taskId = `day-${dayId}-task-${taskIndex}`;
    setCompletedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  const isDayComplete = (day) => {
    return day.tasks.every((_, idx) => completedTasks[`day-${day.id}-task-${idx}`]);
  };

  const getDayProgress = (day) => {
    const done = day.tasks.filter((_, idx) => completedTasks[`day-${day.id}-task-${idx}`]).length;
    return { done, total: day.tasks.length };
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-black p-2 rounded-lg">
              <Rocket className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight">Next.js Masterclass</h1>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">21-Day Roadmap</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex flex-col items-end">
              <span className="text-sm font-medium text-slate-600">Overall Progress</span>
              <span className="text-2xl font-black text-indigo-600">{progressPercentage}%</span>
            </div>
            <div className="w-48 h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div 
                className="h-full bg-indigo-600 transition-all duration-700 ease-out" 
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Timeline</p>
              <p className="text-lg font-bold">21 Days Plan</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Tasks Done</p>
              <p className="text-lg font-bold">{finishedTasksCount} / {totalTasks}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Current Status</p>
              <p className="text-lg font-bold">
                {progressPercentage === 100 ? "Master Achieved!" : progressPercentage > 50 ? "Deep Learning" : "Beginner Phase"}
              </p>
            </div>
          </div>
        </div>

        {/* Week Selector Tabs */}
        <div className="flex p-1 bg-slate-200 rounded-xl w-fit mb-8 overflow-hidden">
          {ROADMAP_DATA.map((week) => (
            <button
              key={week.week}
              onClick={() => setActiveWeek(week.week)}
              className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
                activeWeek === week.week 
                ? "bg-white text-indigo-600 shadow-sm" 
                : "text-slate-600 hover:text-slate-800"
              }`}
            >
              Week {week.week}
            </button>
          ))}
        </div>

        {/* Week Content */}
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="mb-6">
            <h2 className="text-3xl font-black text-slate-900 mb-2">
              {ROADMAP_DATA[activeWeek - 1].title}
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl">
              {ROADMAP_DATA[activeWeek - 1].description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROADMAP_DATA[activeWeek - 1].days.map((day) => {
              const { done, total } = getDayProgress(day);
              const completed = isDayComplete(day);

              return (
                <div 
                  key={day.id} 
                  className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col ${
                    completed 
                    ? "border-green-200 bg-green-50/20" 
                    : "border-slate-200 shadow-sm hover:shadow-md"
                  }`}
                >
                  <div className="p-5 flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-[10px] uppercase tracking-widest font-black px-2 py-1 rounded-md ${
                        completed ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
                      }`}>
                        Day {day.id}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                        <Clock className="w-3 h-3" />
                        {done}/{total} Tasks
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-slate-900 mb-4 leading-tight">
                      {day.title}
                    </h3>

                    <ul className="space-y-3">
                      {day.tasks.map((task, idx) => {
                        const taskId = `day-${day.id}-task-${idx}`;
                        const isTaskDone = !!completedTasks[taskId];

                        return (
                          <li 
                            key={idx}
                            onClick={() => toggleTask(day.id, idx)}
                            className="flex items-start gap-3 group cursor-pointer"
                          >
                            <div className={`mt-0.5 transition-colors ${
                              isTaskDone ? "text-green-500" : "text-slate-300 group-hover:text-indigo-400"
                            }`}>
                              {isTaskDone ? (
                                <CheckCircle2 className="w-5 h-5 fill-current bg-white rounded-full" />
                              ) : (
                                <Circle className="w-5 h-5" />
                              )}
                            </div>
                            <span className={`text-sm leading-snug transition-all ${
                              isTaskDone ? "text-slate-400 line-through" : "text-slate-600"
                            }`}>
                              {task}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className={`h-1.5 w-full bg-slate-100`}>
                    <div 
                      className={`h-full transition-all duration-500 ${
                        completed ? "bg-green-500" : "bg-indigo-500"
                      }`}
                      style={{ width: `${(done / total) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Mobile Sticky Stats */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 flex items-center justify-between z-40">
         <div className="flex items-center gap-4 flex-1">
            <div className="flex-1">
                <div className="flex justify-between text-[10px] font-bold uppercase mb-1">
                    <span>Course Progress</span>
                    <span>{progressPercentage}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-indigo-600 transition-all duration-700" 
                        style={{ width: `${progressPercentage}%` }}
                    />
                </div>
            </div>
            <button 
                onClick={() => {
                  if (confirm('Are you sure you want to reset all progress?')) {
                    setCompletedTasks({});
                  }
                }}
                className="text-xs font-bold text-red-500 bg-red-50 px-3 py-2 rounded-lg"
            >
                Reset
            </button>
         </div>
      </div>
    </div>
  );
}