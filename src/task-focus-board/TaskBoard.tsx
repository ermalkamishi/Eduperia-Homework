import Header from "./Header";
import TaskCard from "./TaskCard";
import AddTaskForm from "./AddTaskForm";
import StatsBar from "./StatsBar";
import type { Category, Priority } from "./TaskCard";
import { useState } from "react";

type Task = {
  id: number;
  title: string;
  category: Category;
  priority: Priority;
  isDone: boolean;
};

const initialTasks: Task[] = [
  { id: 1, title: "Finish project report", category: "Work", priority: "High", isDone: false },
  { id: 2, title: "Study React hooks", category: "Study", priority: "Medium", isDone: true },
  { id: 3, title: "Go for a run", category: "Personal", priority: "Low", isDone: false },
  { id: 4, title: "Reply to client emails", category: "Work", priority: "Medium", isDone: false },
];

type Filter = "All" | Category;

const filters: Filter[] = ["All", "Work", "Study", "Personal"];

function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [selectedCategory, setSelectedCategory] = useState<Filter>("All");
  const [searchText, setSearchText] = useState("");

  const visibleTasks = tasks.filter((task) => {
    const matchesCategory = selectedCategory === "All" || task.category === selectedCategory;
    const matchesSearch = task.title.toLowerCase().includes(searchText.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalCount = tasks.length;
  const completedCount = tasks.filter((task) => task.isDone).length;
  const highRemainingCount = tasks.filter((task) => task.priority === "High" && !task.isDone).length;

  function addTask(title: string, category: Category, priority: Priority) {
    const newTask: Task = { id: Date.now(), title, category, priority, isDone: false };
    setTasks([...tasks, newTask]);
  }

  function toggleTask(id: number) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, isDone: !task.isDone } : task)));
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function editTask(id: number, newTitle: string) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, title: newTitle } : task)));
  }

  function clearCompleted() {
    setTasks(tasks.filter((task) => !task.isDone));
  }

  return (
    <div className="mx-auto max-w-xl p-6">
      <Header />
      <AddTaskForm onAdd={addTask} />
      <StatsBar total={totalCount} completed={completedCount} highRemaining={highRemainingCount} />
      <div className="mb-4 flex justify-center gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setSelectedCategory(filter)}
            className={`rounded-md px-4 py-2 text-sm font-medium ${
              selectedCategory === filter
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search tasks..."
          className="min-w-0 flex-1 rounded-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none"
        />
        <button
          type="button"
          onClick={clearCompleted}
          disabled={completedCount === 0}
          className="rounded-md bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Clear Completed
        </button>
      </div>
      {tasks.length === 0 ? (
        <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500">
          Your board is empty. Add your first task above!
        </p>
      ) : visibleTasks.length === 0 ? (
        <p className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500">
          No tasks match your current filter or search.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              title={task.title}
              category={task.category}
              priority={task.priority}
              isDone={task.isDone}
              onToggle={() => toggleTask(task.id)}
              onDelete={() => deleteTask(task.id)}
              onEdit={(newTitle) => editTask(task.id, newTitle)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskBoard;
