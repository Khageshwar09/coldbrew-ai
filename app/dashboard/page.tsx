import DashboardLayout from "@/components/dashboard/DashboardLayout";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import StatsGrid from "@/components/dashboard/StatsGrid";
import QuickActions from "@/components/dashboard/QuickActions";
import Workspace from "@/components/dashboard/Workspace";
import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import RecentActivity from "@/components/dashboard/RecentActivity";
import TemplateLibrary from "@/components/dashboard/TemplateLibrary";
import AISuggestions from "@/components/dashboard/AISuggestions";
import ProfileCard from "@/components/dashboard/ProfileCard";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Welcome Banner */}
        <WelcomeBanner />

        {/* Statistics */}
        <StatsGrid />

        {/* Quick Actions */}
        <QuickActions />

        {/* AI Workspace */}
        <Workspace />

        {/* Analytics & Activity */}
        <div className="grid gap-8 xl:grid-cols-2">
          <AnalyticsChart />
          <RecentActivity />
        </div>

        {/* Templates & AI Suggestions */}
        <div className="grid gap-8 xl:grid-cols-2">
          <TemplateLibrary />
          <AISuggestions />
        </div>

        {/* Profile */}
        <ProfileCard />

      </div>
    </DashboardLayout>
  );
}