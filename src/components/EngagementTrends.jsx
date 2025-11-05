export default function EngagementTrends() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border">
      <h2 className="text-lg font-semibold">Engagement Trends</h2>
      <p className="text-sm text-gray-500 mb-4">Monitor engagement by audience behavior</p>

      <ul className="text-sm text-gray-600 space-y-2">
        <li>• New Subscribers: 340</li>
        <li>• Returning Users: 220</li>
        <li>• Unopened Emails: 900</li>
        <li>• Click-through Growth: +4%</li>
      </ul>

      <div className="mt-4">
        <div className="text-xs text-gray-500 mb-1">Overall performance rating</div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div className="h-2 bg-green-500 rounded-full w-4/5"></div>
        </div>
      </div>
    </div>
  );
}
