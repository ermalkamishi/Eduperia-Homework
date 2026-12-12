export type Category = "Work" | "Study" | "Personal";
export type Priority = "Low" | "Medium" | "High";

type TaskCardProps = {
  title: string;
  category: Category;
  priority: Priority;
  isDone: boolean;
  onToggle: () => void;
};

const priorityStyles: Record<Priority, string> = {
  High: "border-red-500 text-red-600 bg-red-50",
  Medium: "border-yellow-500 text-yellow-600 bg-yellow-50",
  Low: "border-green-500 text-green-600 bg-green-50",
};

function TaskCard({ title, category, priority, isDone, onToggle }: TaskCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <input
        type="checkbox"
        checked={isDone}
        onChange={onToggle}
        className="h-5 w-5 accent-indigo-600"
      />
      <div className="flex-1 text-left">
        <h3 className={`text-lg font-semibold ${isDone ? "text-gray-400 line-through" : "text-gray-800"}`}>
          {title}
        </h3>
        <p className="text-sm text-gray-500">{category}</p>
      </div>
      <span className={`rounded-full border px-3 py-1 text-xs font-medium ${priorityStyles[priority]}`}>
        {priority}
      </span>
    </div>
  );
}

export default TaskCard;
