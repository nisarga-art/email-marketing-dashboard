export default function CampaignPerformance() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border">
      <h2 className="text-lg font-semibold">Campaign Performance</h2>
      <p className="text-sm text-gray-500 mb-4">Track your latest campaign metrics</p>

      <div className="flex items-center justify-between">
        <div className="text-center">
          <div className="text-4xl font-bold text-blue-600">85%</div>
          <div className="text-gray-500 text-sm">Success Rate</div>
        </div>

        <ul className="space-y-2 text-sm text-gray-600">
          <li>• Open Rate: 28%</li>
          <li>• Click Rate: 12%</li>
          <li>• Conversion: 7%</li>
          <li>• Unsubscribes: 0.5%</li>
        </ul>
      </div>
    </div>
  );
}
