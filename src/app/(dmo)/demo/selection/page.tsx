"use client";

import * as React from "react";
import {
  Combobox,
  MultiSelect,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";

const cities = [
  { label: "Leicester", value: "leicester" },
  { label: "London", value: "london" },
  { label: "Manchester", value: "manchester" },
  { label: "Birmingham", value: "birmingham" },
];

const skills = [
  { label: "React", value: "react" },
  { label: "Next.js", value: "nextjs" },
  { label: ".NET", value: "dotnet" },
  { label: "PostgreSQL", value: "postgres" },
  { label: "Tailwind CSS", value: "tailwind" },
];

export default function DmoSelectionPage() {
  const [city, setCity] = React.useState<string>();
  const [stack, setStack] = React.useState<string[]>(["react", "nextjs"]);

  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Selection"
        description="Select, combobox, and multi-select patterns."
      />

      <DemoSection title="Select">
        <div className="max-w-md">
          <Select onValueChange={setCity} value={city}>
            <SelectTrigger>
              <SelectValue placeholder="Select city" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="leicester">Leicester</SelectItem>
              <SelectItem value="london">London</SelectItem>
              <SelectItem value="manchester">Manchester</SelectItem>
              <SelectItem value="birmingham">Birmingham</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </DemoSection>

      <DemoSection title="Combobox">
        <div className="max-w-md">
          <Combobox
            options={cities}
            value={city}
            onValueChange={setCity}
            placeholder="Choose a city"
          />
        </div>
      </DemoSection>

      <DemoSection title="Multi-select">
        <div className="max-w-md">
          <MultiSelect
            options={skills}
            value={stack}
            onValueChange={setStack}
            placeholder="Select skills"
          />
        </div>
      </DemoSection>
    </div>
  );
}
