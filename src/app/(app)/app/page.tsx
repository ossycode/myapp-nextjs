import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardSection } from "@/components/dashboard/dashboard-section";
import { StatCard } from "@/components/dashboard/stat-card";
import { InsightCard } from "@/components/dashboard/insight-card";
import { ActivityList } from "@/components/dashboard/activity-list";
import { LineChartCard } from "@/components/dashboard/line-chart-card";
import { BarChartCard } from "@/components/dashboard/bar-chart-card";
import { Card, CardContent } from "@/components/ui/card";
import {
  BriefcaseBusiness,
  CircleAlert,
  FolderKanban,
  TrendingUp,
  Users,
} from "lucide-react";

const revenueData = [
  { month: "Jan", value: 18 },
  { month: "Feb", value: 22 },
  { month: "Mar", value: 24 },
  { month: "Apr", value: 27 },
  { month: "May", value: 31 },
  { month: "Jun", value: 29 },
  { month: "Jul", value: 35 },
];

const workloadData = [
  { label: "Design", value: 12 },
  { label: "Build", value: 19 },
  { label: "Review", value: 8 },
  { label: "Deploy", value: 6 },
];

const recentActivity = [
  {
    id: "1",
    title: "New project created",
    description: "Aviation Platform was created by Ossy.",
    time: "10m ago",
    icon: <FolderKanban className="h-4 w-4" />,
  },
  {
    id: "2",
    title: "Team update completed",
    description: "3 users were added to Operations.",
    time: "1h ago",
    icon: <Users className="h-4 w-4" />,
  },
  {
    id: "3",
    title: "Review flagged",
    description: "2 items need attention before release.",
    time: "3h ago",
    icon: <CircleAlert className="h-4 w-4" />,
  },
];

const projects = [
  {
    name: "Aviation Platform",
    owner: "Ossy",
    status: "Active",
    updated: "2 hours ago",
  },
  { name: "Card Trade", owner: "James", status: "In review", updated: "Today" },
  {
    name: "CAS Prep Master",
    owner: "Mia",
    status: "Draft",
    updated: "Yesterday",
  },
  {
    name: "Portfolio Site",
    owner: "Sarah",
    status: "Archived",
    updated: "2 days ago",
  },
];

export default function AppDashboardPage() {
  return (
    <DashboardPage>
      <DashboardHeader
        eyebrow="Workspace"
        title="Dashboard"
        description="Track growth, activity, and current workload across your workspace."
        meta={<Badge variant="outline">Last 30 days</Badge>}
        actions={
          <>
            <Button variant="outline">Export</Button>
            <Button leftIcon={<Plus className="h-4 w-4" />}>New project</Button>
          </>
        }
      />

      <DashboardSection>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Revenue"
            value="£24,320"
            icon={<TrendingUp className="h-5 w-5" />}
            trend="+12.4% vs last month"
            trendTone="positive"
            description="Healthy month-on-month growth."
          />
          <StatCard
            label="Active projects"
            value="18"
            icon={<BriefcaseBusiness className="h-5 w-5" />}
            trend="+3 this week"
            trendTone="positive"
            description="Across internal and client work."
          />
          <StatCard
            label="Team members"
            value="42"
            icon={<Users className="h-5 w-5" />}
            trend="2 pending invites"
            trendTone="neutral"
            description="Organization and internal users."
          />
          <StatCard
            label="Open risks"
            value="7"
            icon={<CircleAlert className="h-5 w-5" />}
            trend="2 urgent"
            trendTone="warning"
            description="Requires action this week."
          />
        </div>
      </DashboardSection>

      <DashboardSection>
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <LineChartCard
              title="Revenue trend"
              description="Monthly workspace revenue trend."
              data={revenueData}
              xKey="month"
              yKey="value"
              yLabel="Revenue"
              actions={<Badge variant="outline">Monthly</Badge>}
            />
          </div>

          <InsightCard
            title="Recent activity"
            description="Latest workspace events."
          >
            <ActivityList items={recentActivity} />
          </InsightCard>
        </div>
      </DashboardSection>

      <DashboardSection>
        <div className="grid gap-6 lg:grid-cols-2">
          <BarChartCard
            title="Current workload"
            description="Projects by workflow stage."
            data={workloadData}
            xKey="label"
            yKey="value"
            yLabel="Items"
          />

          <InsightCard
            title="Focus this week"
            description="Where attention is needed right now."
          >
            <div className="space-y-4">
              <div className="rounded-xl border bg-muted/20 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">Onboarding completion</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      6 invited users still need to complete setup.
                    </p>
                  </div>
                  <Badge variant="warning">Needs action</Badge>
                </div>
              </div>

              <div className="rounded-xl border bg-muted/20 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">Delivery pace</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Average cycle time improved by 8% this month.
                    </p>
                  </div>
                  <Badge variant="success">Improving</Badge>
                </div>
              </div>
            </div>
          </InsightCard>
        </div>
      </DashboardSection>

      <DashboardSection
        title="Recent projects"
        description="Latest operational view of active work."
        actions={<Button variant="ghost">View all</Button>}
      >
        <Card className="rounded-2xl border bg-card shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="px-5 py-3 text-left font-medium text-foreground">
                      Project
                    </th>
                    <th className="px-5 py-3 text-left font-medium text-foreground">
                      Owner
                    </th>
                    <th className="px-5 py-3 text-left font-medium text-foreground">
                      Status
                    </th>
                    <th className="px-5 py-3 text-left font-medium text-foreground">
                      Updated
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((row) => (
                    <tr
                      key={row.name}
                      className="border-b last:border-0 hover:bg-muted/20"
                    >
                      <td className="px-5 py-4 font-medium text-foreground">
                        {row.name}
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">
                        {row.owner}
                      </td>
                      <td className="px-5 py-4">
                        <Badge
                          variant={
                            row.status === "Active"
                              ? "success"
                              : row.status === "Draft"
                                ? "warning"
                                : row.status === "Archived"
                                  ? "outline"
                                  : "primary"
                          }
                        >
                          {row.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 text-muted-foreground">
                        {row.updated}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </DashboardSection>
    </DashboardPage>
  );
}
