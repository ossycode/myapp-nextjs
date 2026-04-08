"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
} from "@/components/ui";
import { z, requiredString } from "@/lib/forms/form-schema";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";
import { AppForm } from "@/components/forms/form";
import { FormField } from "@/components/forms/form-field";
import { FormActions } from "@/components/forms/form-actions";

export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: requiredString("Password").min(
    8,
    "Password must be at least 8 characters",
  ),
  rememberMe: z.boolean().optional(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function DmoLoginFormPage() {
  const [submitted, setSubmitted] = React.useState<LoginFormValues | null>(
    null,
  );

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    mode: "onBlur",
  });

  async function onSubmit(values: LoginFormValues) {
    await sleep(800);
    setSubmitted(values);
  }

  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Login form"
        description="Standard auth login pattern using React Hook Form and Zod."
      />

      <DemoSection title="Example">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <Card>
            <CardHeader>
              <CardTitle>Sign in</CardTitle>
              <CardDescription>
                Use your email and password to continue.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AppForm form={form} onSubmit={onSubmit} className="space-y-6">
                <FormField<LoginFormValues, "email">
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
                      autoComplete="email"
                      placeholder="you@example.com"
                    />
                  )}
                />

                <FormField<LoginFormValues, "password">
                  name="password"
                  label="Password"
                  required
                  render={({ field, hasError, id }) => (
                    <Input
                      {...field}
                      id={id}
                      type="password"
                      value={field.value ?? ""}
                      hasError={hasError}
                      autoComplete="current-password"
                      placeholder="Enter password"
                    />
                  )}
                />

                <FormField<LoginFormValues, "rememberMe">
                  name="rememberMe"
                  render={({ field, id }) => (
                    <label htmlFor={id} className="flex items-center gap-3">
                      <Checkbox
                        id={id}
                        checked={!!field.value}
                        onCheckedChange={(checked) => field.onChange(!!checked)}
                      />
                      <span className="text-sm">Remember me</span>
                    </label>
                  )}
                />

                <FormActions>
                  <Button type="submit" loading={form.formState.isSubmitting}>
                    Sign in
                  </Button>
                </FormActions>
              </AppForm>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Submitted payload</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-md border bg-muted/40 p-4 text-xs text-muted-foreground">
                {JSON.stringify(submitted, null, 2)}
              </pre>
            </CardContent>
          </Card>
        </div>
      </DemoSection>
    </div>
  );
}
