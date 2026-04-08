import { Download, Plus } from "lucide-react";

import { Button } from "@/components/ui";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";

export default function DmoButtonPage() {
  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Button"
        description="Button variants, sizes, icons, loading, and width behavior."
      />

      <DemoSection title="Variants">
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
      </DemoSection>

      <DemoSection title="Sizes">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Add">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </DemoSection>

      <DemoSection title="Icons and loading">
        <div className="flex flex-wrap gap-3">
          <Button leftIcon={<Plus className="h-4 w-4" />}>Create</Button>
          <Button
            variant="outline"
            rightIcon={<Download className="h-4 w-4" />}
          >
            Export
          </Button>
          <Button loading>Saving</Button>
          <Button disabled>Disabled</Button>
        </div>
      </DemoSection>

      <DemoSection title="Full width">
        <div className="max-w-md space-y-3">
          <Button fullWidth>Continue</Button>
          <Button fullWidth variant="outline">
            Cancel
          </Button>
        </div>
      </DemoSection>
    </div>
  );
}
