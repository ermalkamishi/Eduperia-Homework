type StatsBarProps = {
  total: number;
  completed: number;
  highRemaining: number;
};

function StatsBar({ total, completed, highRemaining }: StatsBarProps) {
  return (
    <div className="mb-4 grid grid-cols-3 gap-2 text-center">
      <div className="rounded-lg bg-white p-3 shadow-sm">
        <p className="text-2xl font-bold text-gray-800">{total}</p>
        <p className="text-xs text-gray-500">Total tasks</p>
      </div>
      <div className="rounded-lg bg-white p-3 shadow-sm">
        <p className="text-2xl font-bold text-green-600">{completed}</p>
        <p className="text-xs text-gray-500">Completed</p>
      </div>
      <div className="rounded-lg bg-white p-3 shadow-sm">
        <p className="text-2xl font-bold text-red-600">{highRemaining}</p>
        <p className="text-xs text-gray-500">High priority left</p>
      </div>
    </div>
  );
}

export default StatsBar;
