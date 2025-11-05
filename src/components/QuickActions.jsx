export default function QuickActions() {
  const actions = [
    { title: "Create Campaign", desc: "Design and launch a new campaign" },
    { title: "Browse Templates", desc: "Use ready-made email templates" },
    { title: "View Analytics", desc: "Check your performance metrics" },
    { title: "Segment Lists", desc: "Organize subscribers efficiently" }
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
      <div className="space-y-3">
        {actions.map((a) => (
          <div key={a.title} className="border rounded-lg p-3 hover:shadow-sm">
            <div className="font-medium">{a.title}</div>
            <div className="text-xs text-gray-500">{a.desc}</div>
            <button className="mt-2 text-sm text-blue-600 hover:underline">Get started</button>
          </div>
        ))}
      </div>
    </div>
  );
}
