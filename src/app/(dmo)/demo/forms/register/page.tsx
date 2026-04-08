"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z, requiredString, checkboxRequired } from "@/lib/forms/form-schema";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
} from "@/components/ui";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";
import { AppForm } from "@/components/forms/form";
import { FormField } from "@/components/forms/form-field";
import { FormActions } from "@/components/forms/form-actions";

const registerSchema = z
  .object({
    firstName: requiredString("First name"),
    lastName: requiredString("Last name"),
    email: z.email("Enter a valid email address"),
    password: requiredString("Password").min(
      8,
      "Password must be at least 8 characters",
    ),
    confirmPassword: requiredString("Confirm password"),
    acceptTerms: checkboxRequired("You must accept the terms"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

const defaultValues: RegisterFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function DmoRegisterFormPage() {
  const [submitted, setSubmitted] = React.useState<RegisterFormValues | null>(
    null,
  );

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues,
    mode: "onBlur",
  });
  const values = useWatch({ control: form.control });
  async function onSubmit(values: RegisterFormValues) {
    await sleep(900);
    setSubmitted(values);
  }

  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Register form"
        description="Registration pattern with name fields, password confirmation, terms, and submit state."
      />

      <DemoSection title="Example">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <Card>
            <CardHeader>
              <CardTitle>Create account</CardTitle>
              <CardDescription>
                Standard auth registration form built with the shared form
                pattern.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <AppForm form={form} onSubmit={onSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <FormField<RegisterFormValues, "firstName">
                    name="firstName"
                    label="First name"
                    required
                    render={({ field, hasError, id }) => (
                      <Input
                        {...field}
                        id={id}
                        value={field.value ?? ""}
                        hasError={hasError}
                        autoComplete="given-name"
                        placeholder="First name"
                      />
                    )}
                  />

                  <FormField<RegisterFormValues, "lastName">
                    name="lastName"
                    label="Last name"
                    required
                    render={({ field, hasError, id }) => (
                      <Input
                        {...field}
                        id={id}
                        value={field.value ?? ""}
                        hasError={hasError}
                        autoComplete="family-name"
                        placeholder="Last name"
                      />
                    )}
                  />
                </div>

                <FormField<RegisterFormValues, "email">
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

                <div className="grid gap-6 md:grid-cols-2">
                  <FormField<RegisterFormValues, "password">
                    name="password"
                    label="Password"
                    required
                    description="Must be at least 8 characters."
                    render={({ field, hasError, id }) => (
                      <Input
                        {...field}
                        id={id}
                        type="password"
                        value={field.value ?? ""}
                        hasError={hasError}
                        autoComplete="new-password"
                        placeholder="Create password"
                      />
                    )}
                  />

                  <FormField<RegisterFormValues, "confirmPassword">
                    name="confirmPassword"
                    label="Confirm password"
                    required
                    render={({ field, hasError, id }) => (
                      <Input
                        {...field}
                        id={id}
                        type="password"
                        value={field.value ?? ""}
                        hasError={hasError}
                        autoComplete="new-password"
                        placeholder="Repeat password"
                      />
                    )}
                  />
                </div>

                <FormField<RegisterFormValues, "acceptTerms">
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
                          I accept the terms and privacy policy
                        </span>
                        <p className="text-sm text-muted-foreground">
                          Required before account creation.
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
                      setSubmitted(null);
                    }}
                  >
                    Reset
                  </Button>

                  <Button type="submit" loading={form.formState.isSubmitting}>
                    Create account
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
                  Quick visibility into validation and submission behavior.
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
