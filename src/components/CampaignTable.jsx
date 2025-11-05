export default function CampaignTable() {
  const data = [
    { status: "Sent", recipients: "1,200", performance: "88%", revenue: "$2,340", date: "Oct 21" },
    { status: "Scheduled", recipients: "980", performance: "–", revenue: "$0", date: "Oct 24" },
    { status: "Draft", recipients: "–", performance: "–", revenue: "–", date: "Oct 25" },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-5 border">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Campaigns</h2>
        <input
          type="text"
          placeholder="Search campaigns..."
          className="border rounded-md px-3 py-2 text-sm focus:outline-none"
        />
      </div>

      <table className="w-full text-sm text-left">
        <thead className="text-gray-600 border-b">
          <tr>
            <th>Status</th>
            <th>Recipients</th>
            <th>Performance</th>
            <th>Revenue</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          {data.map((d, i) => (
            <tr key={i} className="border-b hover:bg-gray-50">
              <td>{d.status}</td>
              <td>{d.recipients}</td>
              <td>{d.performance}</td>
              <td>{d.revenue}</td>
              <td>{d.date}</td>
              <td><button className="text-blue-600 hover:underline">View</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end text-sm text-gray-600 mt-3">
        Previous 1 2 3 … 10 Next
      </div>
    </div>
  );
}
