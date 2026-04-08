"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { z, requiredString, checkboxRequired } from "@/lib/forms/form-schema";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  Input,
  MultiSelect,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  Badge,
} from "@/components/ui";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";
import { AppForm } from "@/components/forms/form";
import { FormField } from "@/components/forms/form-field";
import { FormActions } from "@/components/forms/form-actions";
import { DemoCard } from "@/components/demo/demo-card";

const roleOptions = [
  { label: "Administrator", value: "admin" },
  { label: "Manager", value: "manager" },
  { label: "Editor", value: "editor" },
  { label: "Viewer", value: "viewer" },
];

const stackOptions = [
  { label: "React", value: "react" },
  { label: "Next.js", value: "nextjs" },
  { label: ".NET", value: "dotnet" },
  { label: "PostgreSQL", value: "postgres" },
  { label: "Tailwind CSS", value: "tailwind" },
];

const regionOptions = [
  { label: "United Kingdom", value: "uk" },
  { label: "Europe", value: "eu" },
  { label: "North America", value: "na" },
  { label: "Africa", value: "africa" },
];

const demoFormSchema = z.object({
  fullName: requiredString("Full name").min(
    2,
    "Full name must be at least 2 characters",
  ),
  email: z.email("Enter a valid email address"),
  bio: z.string().trim().min(10, "Bio must be at least 10 characters"),
  status: z.string().min(1, "Status is required"),
  role: z.string().min(1, "Role is required"),
  region: z.string().min(1, "Region is required"),
  skills: z.array(z.string()).min(1, "Select at least one skill"),
  acceptTerms: checkboxRequired("You must accept the terms"),
});

type DemoFormValues = z.infer<typeof demoFormSchema>;

const defaultValues: DemoFormValues = {
  fullName: "",
  email: "",
  bio: "",
  status: "",
  role: "",
  region: "",
  skills: [],
  acceptTerms: false,
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function DmoFormsPage() {
  const [submittedValues, setSubmittedValues] =
    React.useState<DemoFormValues | null>(null);

  const form = useForm<DemoFormValues>({
    resolver: zodResolver(demoFormSchema),
    defaultValues,
    mode: "onBlur",
  });

  const values = useWatch({ control: form.control });

  async function onSubmit(values: DemoFormValues) {
    await sleep(800);
    setSubmittedValues(values);
  }

  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Forms"
        description="Standardized React Hook Form + Zod pattern using reusable field wrappers."
      />

      <DemoSection title="Auth-style demo pages">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <DemoCard
            href="/demo/forms/login"
            title="Login form"
            description="Email, password, remember me, validation, and submit state."
          />
          <DemoCard
            href="/demo/forms/register"
            title="Register form"
            description="Name, email, password confirmation, terms, and validation."
          />
          <DemoCard
            href="/demo/forms/forgot-password"
            title="Forgot password form"
            description="Recovery flow pattern with simple validation and success state."
          />
        </div>
      </DemoSection>

      <DemoSection title="Full feature form">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <Card>
            <CardHeader>
              <CardTitle>Profile settings form</CardTitle>
              <CardDescription>
                Demonstrates text inputs, textarea, select, combobox,
                multi-select, checkbox, validation, and submit state.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <AppForm form={form} onSubmit={onSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <FormField<DemoFormValues, "fullName">
                    name="fullName"
                    label="Full name"
                    required
                    description="This is the name displayed to other users."
                    render={({ field, hasError, id }) => (
                      <Input
                        {...field}
                        id={id}
                        value={field.value ?? ""}
                        hasError={hasError}
                        placeholder="Enter full name"
                      />
                    )}
                  />

                  <FormField<DemoFormValues, "email">
                    name="email"
                    label="Email"
                    required
                    render={({ field, hasError, id }) => (
                      <Input
                        {...field}
                        id={id}
                        type="email"
                        value={field.value ?? ""}
                        hasError={hasError}
                        placeholder="you@example.com"
                      />
                    )}
                  />
                </div>

                <FormField<DemoFormValues, "bio">
                  name="bio"
                  label="Bio"
                  description="Short description for your public profile."
                  render={({ field, hasError, id }) => (
                    <Textarea
                      {...field}
                      id={id}
                      value={field.value ?? ""}
                      hasError={hasError}
                      placeholder="Write a short bio..."
                    />
                  )}
                />

                <div className="grid gap-6 md:grid-cols-3">
                  <FormField<DemoFormValues, "status">
                    name="status"
                    label="Status"
                    required
                    render={({ field }) => (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choose status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />

                  <FormField<DemoFormValues, "role">
                    name="role"
                    label="Role"
                    required
                    render={({ field }) => (
                      <Combobox
                        options={roleOptions}
                        value={field.value}
                        onValueChange={field.onChange}
                        placeholder="Choose role"
                      />
                    )}
                  />

                  <FormField<DemoFormValues, "region">
                    name="region"
                    label="Region"
                    required
                    render={({ field }) => (
                      <Combobox
                        options={regionOptions}
                        value={field.value}
                        onValueChange={field.onChange}
                        placeholder="Choose region"
                      />
                    )}
                  />
                </div>

                <FormField<DemoFormValues, "skills">
                  name="skills"
                  label="Skills"
                  description="Select one or more primary skills."
                  render={({ field }) => (
                    <MultiSelect
                      options={stackOptions}
                      value={field.value ?? []}
                      onValueChange={field.onChange}
                      placeholder="Select skills"
                    />
                  )}
                />

                <FormField<DemoFormValues, "acceptTerms">
                  name="acceptTerms"
                  render={({ field, id }) => (
                    <label htmlFor={id} className="flex items-start gap-3">
                      <Checkbox
                        id={id}
                        checked={!!field.value}
                        onCheckedChange={(checked) => field.onChange(!!checked)}
                      />
                      <div className="space-y-1">
                        <span className="text-sm font-medium">
                          Accept terms
                        </span>
                        <p className="text-sm text-muted-foreground">
                          You must accept the terms before submitting.
                        </p>
                      </div>
                    </label>
                  )}
                />

                <FormActions>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      form.reset(defaultValues);
                      setSubmittedValues(null);
                    }}
                  >
                    Reset
                  </Button>

                  <Button type="submit" loading={form.formState.isSubmitting}>
                    Save changes
                  </Button>
                </FormActions>
              </AppForm>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Form state</CardTitle>
                <CardDescription>
                  Useful while building new features and debugging validation.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant={form.formState.isValid ? "success" : "warning"}
                  >
                    {form.formState.isValid ? "Valid" : "Invalid"}
                  </Badge>

                  <Badge
                    variant={form.formState.isDirty ? "primary" : "outline"}
                  >
                    {form.formState.isDirty ? "Dirty" : "Pristine"}
                  </Badge>

                  <Badge
                    variant={
                      form.formState.isSubmitting ? "primary" : "outline"
                    }
                  >
                    {form.formState.isSubmitting ? "Submitting" : "Idle"}
                  </Badge>
                </div>

                <pre className="overflow-x-auto rounded-md border bg-muted/40 p-4 text-xs text-muted-foreground">
                  {JSON.stringify(
                    {
                      values,
                      errors: form.formState.errors,
                    },
                    null,
                    2,
                  )}
                </pre>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Last submitted payload</CardTitle>
                <CardDescription>
                  Shows what the normalized submit payload looks like.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submittedValues ? (
                  <pre className="overflow-x-auto rounded-md border bg-muted/40 p-4 text-xs text-muted-foreground">
                    {JSON.stringify(submittedValues, null, 2)}
                  </pre>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Submit the form to preview the payload.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </DemoSection>
    </div>
  );
}
