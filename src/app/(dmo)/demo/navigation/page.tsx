"use client";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui";

export default function DmoNavigationPage() {
  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Navigation"
        description="Navigation and section switching patterns using tabs."
      />

      <DemoSection title="Tabs">
        <Tabs defaultValue="preview" className="w-full">
          <TabsList>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
          </TabsList>

          <TabsContent value="preview" className="rounded-md border p-4">
            Preview content goes here.
          </TabsContent>

          <TabsContent value="code" className="rounded-md border p-4">
            Code example content goes here.
          </TabsContent>

          <TabsContent value="notes" className="rounded-md border p-4">
            Notes content goes here.
          </TabsContent>
        </Tabs>
      </DemoSection>

      <DemoSection title="Accordion">
        <div className="max-w-2xl">
          <Accordion
            type="single"
            collapsible
            className="w-full rounded-lg border bg-card px-4"
          >
            <AccordionItem value="item-1">
              <AccordionTrigger>What is included?</AccordionTrigger>
              <AccordionContent>
                You get the base UI primitives, shells, forms, and data-table
                patterns.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>
                Can I reuse this across projects?
              </AccordionTrigger>
              <AccordionContent>
                Yes. The whole point is to keep this reusable across many
                products.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Should I use this for FAQs?</AccordionTrigger>
              <AccordionContent>
                Yes, and also for settings panels, collapsible help sections,
                and advanced filters.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </DemoSection>
    </div>
  );
}
