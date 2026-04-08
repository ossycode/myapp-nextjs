import { DemoCard } from "@/components/demo/demo-card";
import { DemoPageHeader } from "@/components/demo/demo-page-header";

export default function demoHomePage() {
  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Design System Demo"
        description="Internal playground for testing and reviewing UI primitives."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <DemoCard
          href="/demo/button"
          title="Button"
          description="Variants, sizes, disabled states, icon buttons, and loading."
        />
        <DemoCard
          href="/demo/input"
          title="Input"
          description="Input, label, searchable input, textarea, and checkbox."
        />
        <DemoCard
          href="/demo/feedback"
          title="Feedback"
          description="Badge, card, empty state, skeleton, and error state."
        />
        <DemoCard
          href="/demo/overlays"
          title="Overlays"
          description="Dialog, drawer, and dropdown menu interactions."
        />
        <DemoCard
          href="/demo/selection"
          title="Selection"
          description="Select, combobox, and multi-select patterns."
        />
        <DemoCard
          href="/demo/navigation"
          title="Navigation"
          description="Tabs and navigation-related interaction patterns."
        />
        <DemoCard
          href="/demo/upload"
          title="Upload"
          description="Single file, multiple files, validation, and progress states."
        />
        <DemoCard
          href="/demo/table"
          title="Data Table"
          description="Pagination, sorting, search, filters, and loading/empty/error states."
        />
        <DemoCard
          href="/demo/forms"
          title="Forms"
          description="React Hook Form + Zod, reusable field wrappers, validation, and submit states."
        />
      </div>
    </div>
  );
}
