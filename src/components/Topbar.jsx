export default function Topbar() {
  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 border-b shadow-sm">
      <div className="text-lg font-semibold">Dashboard Overview</div>
      <div className="text-sm text-gray-600">
        Welcome back, <span className="font-medium text-gray-800">Nisarga</span>
      </div>
      <div className="flex items-center gap-3 text-sm">
        <span className="inline-flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-gray-700">All systems operational</span>
        </span>
        <div className="text-xs text-gray-500">+ 5 15 options operational</div>
      </div>
    </header>
  );
}
