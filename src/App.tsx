import { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  LayoutDashboard,
  Moon,
  Plus,
  Search,
  Settings,
  SquareCheckBig,
  Sun,
  Users,
} from "lucide-react";

type View = "dashboard" | "tasks" | "calendar" | "team" | "settings";
type Status = "todo" | "progress" | "review" | "done";

interface Task {
  id: string;
  title: string;
  status: Status;
  tag: string;
  due: string;
}

const SEED_TASKS: Task[] = [
  { id: "t1", title: "Set up ILD workspace shell", status: "done", tag: "Frontend", due: "Done" },
  { id: "t2", title: "Design Kanban board columns", status: "progress", tag: "Design", due: "In 2 days" },
  { id: "t3", title: "Connect task filters", status: "todo", tag: "Backend", due: "In 4 days" },
  { id: "t4", title: "Review calendar events", status: "review", tag: "QA", due: "Tomorrow" },
];

const COLUMNS: { id: Status; label: string }[] = [
  { id: "todo", label: "To do" },
  { id: "progress", label: "In progress" },
  { id: "review", label: "In review" },
  { id: "done", label: "Done" },
];

export default function App() {
  const [view, setView] = useState<View>("dashboard");
  const [dark, setDark] = useState(false);
  const [accent, setAccent] = useState("#1f7a5c");
  const [query, setQuery] = useState("");
  const [tasks, setTasks] = useState<Task[]>(SEED_TASKS);
  const [newTitle, setNewTitle] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter((t) => t.title.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q));
  }, [tasks, query]);

  const addTask = () => {
    const title = newTitle.trim();
    if (!title) return;
    setTasks((prev) => [
      { id: `t-${Date.now()}`, title, status: "todo", tag: "General", due: "In 5 days" },
      ...prev,
    ]);
    setNewTitle("");
  };

  const cycleStatus = (id: string) => {
    const order: Status[] = ["todo", "progress", "review", "done"];
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: next };
      })
    );
  };

  const doneCount = tasks.filter((t) => t.status === "done").length;

  return (
    <div
      style={{ "--ild-a": accent } as React.CSSProperties}
      className={dark ? "min-h-screen bg-[#0b100d] text-[#e7eee9]" : "min-h-screen bg-[#e9ebe9] text-[#131a15]"}
    >
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col md:flex-row">
        <aside className={dark ? "w-full border-b border-[#243029] bg-[#131b16] p-4 md:w-60 md:border-r md:border-b-0" : "w-full border-b border-[#e3e7e4] bg-[#fdfdfc] p-4 md:w-60 md:border-r md:border-b-0"}>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span
                className="grid h-9 w-9 place-items-center rounded-xl text-sm font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                ILD
              </span>
              <span className="text-lg font-semibold tracking-tight">ILD</span>
            </div>
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="rounded-full border border-current/15 p-2"
              aria-label="Toggle theme"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <nav className="flex gap-1 overflow-x-auto md:flex-col">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "tasks", label: "Tasks", icon: SquareCheckBig },
              { id: "calendar", label: "Calendar", icon: CalendarDays },
              { id: "team", label: "Team", icon: Users },
              { id: "settings", label: "Settings", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id as View)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap transition"
                  style={active ? { backgroundColor: accent, color: "#fff" } : undefined}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-4 md:p-6">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">ILD</h1>
              <p className="text-sm opacity-70">Workspace dashboard</p>
            </div>
            <label className={dark ? "flex items-center gap-2 rounded-full border border-[#243029] bg-[#172019] px-3.5 py-2 text-sm" : "flex items-center gap-2 rounded-full border border-[#e3e7e4] bg-[#fdfdfc] px-3.5 py-2 text-sm"}>
              <Search className="h-4 w-4 opacity-60" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tasks..."
                className="bg-transparent outline-none"
              />
            </label>
          </header>

          {view === "dashboard" && (
            <section className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className={dark ? "rounded-2xl bg-[#172019] p-4" : "rounded-2xl bg-[#fdfdfc] p-4 shadow-sm"}>
                  <div className="text-xs opacity-70">Total tasks</div>
                  <div className="mt-1 text-2xl font-semibold">{tasks.length}</div>
                </div>
                <div className={dark ? "rounded-2xl bg-[#172019] p-4" : "rounded-2xl bg-[#fdfdfc] p-4 shadow-sm"}>
                  <div className="text-xs opacity-70">Completed</div>
                  <div className="mt-1 flex items-center gap-2 text-2xl font-semibold">
                    <CheckCircle2 className="h-5 w-5" style={{ color: accent }} />
                    {doneCount}
                  </div>
                </div>
                <div className={dark ? "rounded-2xl bg-[#172019] p-4" : "rounded-2xl bg-[#fdfdfc] p-4 shadow-sm"}>
                  <div className="text-xs opacity-70">Active view</div>
                  <div className="mt-1 text-2xl font-semibold capitalize">{view}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTask()}
                  placeholder="Add a new task to ILD..."
                  className={dark ? "flex-1 rounded-xl border border-[#243029] bg-[#172019] px-3.5 py-2 text-sm outline-none" : "flex-1 rounded-xl border border-[#e3e7e4] bg-[#fdfdfc] px-3.5 py-2 text-sm outline-none"}
                />
                <button
                  type="button"
                  onClick={addTask}
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium text-white"
                  style={{ backgroundColor: accent }}
                >
                  <Plus className="h-4 w-4" />
                  Add
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                {COLUMNS.map((col) => {
                  const items = filtered.filter((t) => t.status === col.id);
                  return (
                    <div
                      key={col.id}
                      className={dark ? "rounded-2xl bg-[#131b16] p-3.5" : "rounded-2xl bg-[#fdfdfc] p-3.5 shadow-sm"}
                    >
                      <div className="mb-3 flex items-center justify-between text-sm font-medium">
                        <span>{col.label}</span>
                        <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs">{items.length}</span>
                      </div>
                      <div className="space-y-2.5">
                        {items.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => cycleStatus(t.id)}
                            className={dark ? "w-full rounded-xl border border-[#243029] bg-[#172019] p-3 text-left" : "w-full rounded-xl border border-[#e3e7e4] bg-[#f5f6f5] p-3 text-left"}
                          >
                            <div className="text-sm font-medium">{t.title}</div>
                            <div className="mt-2 flex items-center justify-between text-xs opacity-70">
                              <span>{t.tag}</span>
                              <span>{t.due}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {view === "tasks" && (
            <div className={dark ? "space-y-2 rounded-2xl bg-[#172019] p-4" : "space-y-2 rounded-2xl bg-[#fdfdfc] p-4 shadow-sm"}>
              {filtered.map((t) => (
                <div key={t.id} className="flex items-center justify-between rounded-xl border border-current/10 px-3.5 py-2.5 text-sm">
                  <span>{t.title}</span>
                  <span className="opacity-70">{t.status}</span>
                </div>
              ))}
            </div>
          )}

          {view === "calendar" && (
            <div className={dark ? "rounded-2xl bg-[#172019] p-5 text-sm" : "rounded-2xl bg-[#fdfdfc] p-5 text-sm shadow-sm"}>
              ILD sprint check-ins and deadlines will live here next.
            </div>
          )}

          {view === "team" && (
            <div className={dark ? "rounded-2xl bg-[#172019] p-5 text-sm" : "rounded-2xl bg-[#fdfdfc] p-5 text-sm shadow-sm"}>
              Team roster and workload cards for ILD.
            </div>
          )}

          {view === "settings" && (
            <div className={dark ? "space-y-4 rounded-2xl bg-[#172019] p-5" : "space-y-4 rounded-2xl bg-[#fdfdfc] p-5 shadow-sm"}>
              <div className="text-sm font-medium">Accent color</div>
              <div className="flex gap-2">
                {["#1f7a5c", "#2f55c9", "#b06d0a", "#7a4bc9"].map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setAccent(hex)}
                    className="h-8 w-8 rounded-full border-2 border-white"
                    style={{ backgroundColor: hex }}
                    aria-label={`Accent ${hex}`}
                  />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
