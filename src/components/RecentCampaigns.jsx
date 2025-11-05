export default function RecentCampaigns() {
  const campaigns = [
    { name: "Summer Sale", date: "Oct 25, 2025" },
    { name: "Festive Offers", date: "Oct 30, 2025" },
    { name: "Re-engagement Drive", date: "Nov 3, 2025" }
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border">
      <h2 className="text-lg font-semibold mb-4">Recent Campaigns</h2>
      <ul className="text-sm text-gray-600 space-y-2">
        {campaigns.map((c) => (
          <li key={c.name} className="flex justify-between">
            <span>{c.name}</span>
            <span className="text-gray-400">{c.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
