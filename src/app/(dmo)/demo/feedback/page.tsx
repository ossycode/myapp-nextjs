import { Inbox } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  ErrorState,
  Skeleton,
} from "@/components/ui";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";

export default function DmoFeedbackPage() {
  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Feedback"
        description="Cards, badges, loading skeletons, empty states, and error states."
      />

      <DemoSection title="Badges">
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="destructive">Error</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </DemoSection>

      <DemoSection title="Card">
        <div className="max-w-xl">
          <Card>
            <CardHeader>
              <CardTitle>Team Overview</CardTitle>
              <CardDescription>
                Reusable content surface with slots.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Cards should work for dashboards, detail views, settings pages,
                and empty states.
              </p>
            </CardContent>
          </Card>
        </div>
      </DemoSection>

      <DemoSection title="Skeleton">
        <div className="max-w-xl space-y-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-24 w-full" />
        </div>
      </DemoSection>

      <DemoSection title="Empty state">
        <EmptyState
          icon={<Inbox className="h-8 w-8" />}
          title="No projects yet"
          description="Create your first project to start using the dashboard."
          action={<Button>Create project</Button>}
        />
      </DemoSection>

      <DemoSection title="Error state">
        <ErrorState
          title="Could not load data"
          description="There was a problem fetching this resource. Please try again."
          action={<Button variant="outline">Retry</Button>}
        />
      </DemoSection>
    </div>
  );
}
