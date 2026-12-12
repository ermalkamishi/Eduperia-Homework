import Header from "./Header";
import TaskCard from "./TaskCard";
import type { Category, Priority } from "./TaskCard";

type Task = {
  id: number;
  title: string;
  category: Category;
  priority: Priority;
  isDone: boolean;
};

const tasks: Task[] = [
  { id: 1, title: "Finish project report", category: "Work", priority: "High", isDone: false },
  { id: 2, title: "Study React hooks", category: "Study", priority: "Medium", isDone: true },
  { id: 3, title: "Go for a run", category: "Personal", priority: "Low", isDone: false },
  { id: 4, title: "Reply to client emails", category: "Work", priority: "Medium", isDone: false },
];

function TaskBoard() {
  return (
    <div className="mx-auto max-w-xl p-6">
      <Header />
      <div className="flex flex-col gap-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            category={task.category}
            priority={task.priority}
            isDone={task.isDone}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskBoard;
