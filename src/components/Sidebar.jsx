export default function Sidebar() {
  const items = [
    "Dashboard", "Email Lists", "Email Accounts", "Email Campaign",
    "Analytics", "Master List"
  ];

  return (
    <aside className="w-64 bg-white border-r shadow-sm hidden md:block">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Email-marketing</h1>
        <nav className="flex flex-col gap-2">
          {items.map((i) => (
            <a
              key={i}
              href="#"
              className={`px-3 py-2 rounded-lg text-sm ${
                i === "Dashboard"
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {i}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
