"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "@/lib/forms/form-schema";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from "@/components/ui";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";
import { AppForm } from "@/components/forms/form";
import { FormField } from "@/components/forms/form-field";
import { FormActions } from "@/components/forms/form-actions";

const forgotPasswordSchema = z.object({
  email: z.email("Enter a valid email address"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

const defaultValues: ForgotPasswordFormValues = {
  email: "",
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function DmoForgotPasswordFormPage() {
  const [submitted, setSubmitted] =
    React.useState<ForgotPasswordFormValues | null>(null);
  const [sent, setSent] = React.useState(false);

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues,
    mode: "onBlur",
  });
  const values = useWatch({ control: form.control });

  async function onSubmit(values: ForgotPasswordFormValues) {
    setSent(false);
    await sleep(800);
    setSubmitted(values);
    setSent(true);
  }

  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Forgot password form"
        description="Simple recovery flow using the same shared form structure."
      />

      <DemoSection title="Example">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <Card>
            <CardHeader>
              <CardTitle>Reset password</CardTitle>
              <CardDescription>
                Enter your email and we’ll send reset instructions.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <AppForm form={form} onSubmit={onSubmit} className="space-y-6">
                <FormField<ForgotPasswordFormValues, "email">
                  name="email"
                  label="Email"
                  required
                  description="Use the email address linked to your account."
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

                <FormActions>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      form.reset(defaultValues);
                      setSubmitted(null);
                      setSent(false);
                    }}
                  >
                    Reset
                  </Button>

                  <Button type="submit" loading={form.formState.isSubmitting}>
                    Send reset link
                  </Button>
                </FormActions>
              </AppForm>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Status</CardTitle>
                <CardDescription>
                  Useful to check success-state handling.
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
                    variant={
                      form.formState.isSubmitting ? "primary" : "outline"
                    }
                  >
                    {form.formState.isSubmitting ? "Submitting" : "Idle"}
                  </Badge>

                  <Badge variant={sent ? "success" : "outline"}>
                    {sent ? "Email sent" : "Not sent"}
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
                <CardTitle>Submitted payload</CardTitle>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <pre className="overflow-x-auto rounded-md border bg-muted/40 p-4 text-xs text-muted-foreground">
                    {JSON.stringify(submitted, null, 2)}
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
