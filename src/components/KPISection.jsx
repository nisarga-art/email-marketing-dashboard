const KPI_DATA = [
  { title: 'Active Subscribers', value: '12,430', meta: '+2.4% this month', progress: 78 },
  { title: 'Revenue Generated', value: '$24,120', meta: 'Monthly revenue', progress: 62 },
  { title: 'Text Campaigns', value: '18', meta: 'Live & scheduled', progress: 35 },
  { title: 'Average Open Rate', value: '28.4%', meta: 'Industry avg: 25%', progress: 28 },
  { title: 'Bounce Rate', value: '1.2%', meta: 'Lower is better', progress: 12 }
];

export default function KPISection() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {KPI_DATA.map((k) => (
        <div key={k.title} className="bg-white p-4 rounded-2xl shadow-sm border">
          <div className="text-xs text-gray-500">{k.title}</div>
          <div className="text-2xl font-bold">{k.value}</div>
          <div className="text-sm text-gray-500 mt-1">{k.meta}</div>
          <div className="mt-3 h-2 bg-gray-100 rounded-full">
            <div
              className="h-2 bg-blue-500 rounded-full"
              style={{ width: `${k.progress}%` }}
            ></div>
          </div>
        </div>
      ))}
    </section>
  );
}
