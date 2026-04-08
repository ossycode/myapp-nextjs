"use client";

import * as React from "react";

import {
  Checkbox,
  DateInput,
  Input,
  Label,
  SearchableInput,
  Textarea,
} from "@/components/ui";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";

export default function DmoInputPage() {
  const [search, setSearch] = React.useState("Search term");
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [dob, setDob] = React.useState<Date | undefined>();
  const [deadline, setDeadline] = React.useState<Date | undefined>();

  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Input"
        description="Input primitives, label pairing, textarea, searchable input, checkbox, and date input."
      />

      <DemoSection title="Input + label">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Enter your name" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="disabled-input">Disabled</Label>
            <Input
              id="disabled-input"
              disabled
              value="Disabled value"
              readOnly
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="error-input">Error state</Label>
            <Input id="error-input" hasError defaultValue="Invalid value" />
          </div>
        </div>
      </DemoSection>

      <DemoSection title="Searchable input">
        <div className="max-w-md space-y-2">
          <Label htmlFor="search-demo">Search</Label>
          <SearchableInput
            id="search-demo"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
            placeholder="Search projects..."
          />
        </div>
      </DemoSection>

      <DemoSection title="Textarea">
        <div className="max-w-2xl space-y-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea id="notes" placeholder="Write something here..." />
        </div>
      </DemoSection>

      <DemoSection title="Checkbox">
        <div className="space-y-4">
          <label className="flex items-center gap-3">
            <Checkbox />
            <span className="text-sm">Accept terms and conditions</span>
          </label>

          <label className="flex items-center gap-3">
            <Checkbox defaultChecked />
            <span className="text-sm">Enable notifications</span>
          </label>

          <label className="flex items-center gap-3">
            <Checkbox disabled />
            <span className="text-sm text-muted-foreground">
              Disabled option
            </span>
          </label>
        </div>
      </DemoSection>

      <DemoSection title="Date input">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="max-w-md space-y-2">
            <Label>Standard date</Label>
            <DateInput
              value={date}
              onChange={setDate}
              placeholder="Choose a date"
            />
          </div>

          <div className="max-w-md space-y-2">
            <Label>Date of birth</Label>
            <DateInput
              value={dob}
              onChange={setDob}
              placeholder="Choose DOB"
              startMonth={new Date(1940, 0, 1)}
              endMonth={new Date()}
              reverseYears
            />
          </div>

          <div className="max-w-md space-y-2">
            <Label>Deadline range</Label>
            <DateInput
              value={deadline}
              onChange={setDeadline}
              placeholder="Choose deadline"
              minDate={new Date(2026, 0, 1)}
              maxDate={new Date(2026, 11, 31)}
              startMonth={new Date(2026, 0, 1)}
              endMonth={new Date(2026, 11, 31)}
              reverseYears={false}
            />
          </div>

          <div className="max-w-md space-y-2">
            <Label>Disabled</Label>
            <DateInput value={new Date(2026, 3, 6)} disabled />
          </div>
        </div>
      </DemoSection>
    </div>
  );
}
