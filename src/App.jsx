import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import KPISection from './components/KPISection';
import CampaignPerformance from './components/CampaignPerformance';
import EngagementTrends from './components/EngagementTrends';
import QuickActions from './components/QuickActions';
import RecentCampaigns from './components/RecentCampaigns';
import CampaignTable from './components/CampaignTable';

export default function App() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="p-6 space-y-8">
          <KPISection />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <CampaignPerformance />
              <EngagementTrends />
            </div>

            <div className="space-y-6">
              <QuickActions />
              <RecentCampaigns />
            </div>
          </div>

          <CampaignTable />
        </main>
      </div>
    </div>
  );
}
