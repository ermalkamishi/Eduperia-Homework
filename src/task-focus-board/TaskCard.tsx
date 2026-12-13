import { useState } from "react";
import type { SubmitEvent } from "react";

export type Category = "Work" | "Study" | "Personal";
export type Priority = "Low" | "Medium" | "High";

type TaskCardProps = {
  title: string;
  category: Category;
  priority: Priority;
  isDone: boolean;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: (newTitle: string) => void;
};

const priorityStyles: Record<Priority, string> = {
  High: "border-red-500 text-red-600 bg-red-50",
  Medium: "border-yellow-500 text-yellow-600 bg-yellow-50",
  Low: "border-green-500 text-green-600 bg-green-50",
};

function TaskCard({ title, category, priority, isDone, onToggle, onDelete, onEdit }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  function startEditing() {
    setDraft(title);
    setIsEditing(true);
  }

  function handleSave(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (draft.trim() === "") return;
    onEdit(draft.trim());
    setIsEditing(false);
  }

  return (
    <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <input
        type="checkbox"
        checked={isDone}
        onChange={onToggle}
        className="h-5 w-5 accent-indigo-600"
      />
      {isEditing ? (
        <form onSubmit={handleSave} className="flex flex-1 gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoFocus
            className="min-w-0 flex-1 rounded-md border border-gray-300 px-2 py-1 focus:border-indigo-500 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-md bg-indigo-600 px-3 py-1 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Save
          </button>
        </form>
      ) : (
        <div className="flex-1 text-left">
          <h3 className={`text-lg font-semibold ${isDone ? "text-gray-400 line-through" : "text-gray-800"}`}>
            {title}
          </h3>
          <p className="text-sm text-gray-500">{category}</p>
        </div>
      )}
      <span className={`rounded-full border px-3 py-1 text-xs font-medium ${priorityStyles[priority]}`}>
        {priority}
      </span>
      {!isEditing && (
        <button
          type="button"
          onClick={startEditing}
          className="rounded-md bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200"
        >
          Edit
        </button>
      )}
      <button
        type="button"
        onClick={onDelete}
        className="rounded-md bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
}

export default TaskCard;
