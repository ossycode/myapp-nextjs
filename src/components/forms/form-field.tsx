"use client";

import * as React from "react";
import {
  Controller,
  ControllerRenderProps,
  useFormContext,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import { Label } from "@/components/ui/label";
import { FormError } from "./form-error";
import { FormDescription } from "./form-description";
import { cn } from "@/lib/utils/cn";

type RenderFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  field: ControllerRenderProps<TFieldValues, TName>;
  hasError: boolean;
  id: string;
};

type FormFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  name: TName;
  label?: string;
  description?: string;
  required?: boolean;
  className?: string;
  control?: Control<TFieldValues>;
  render: (props: RenderFieldProps<TFieldValues, TName>) => React.ReactNode;
};

export function FormField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  name,
  label,
  description,
  required,
  className,
  control,
  render,
}: FormFieldProps<TFieldValues, TName>) {
  const methods = useFormContext<TFieldValues>();
  const finalControl = control ?? methods.control;
  const error = methods.formState.errors[name];
  const id = React.useId();

  return (
    <Controller
      name={name}
      control={finalControl}
      render={({ field }) => (
        <div className={cn("space-y-2", className)}>
          {label ? (
            <Label htmlFor={id}>
              {label}
              {required ? (
                <span className="ml-1 text-destructive">*</span>
              ) : null}
            </Label>
          ) : null}

          {render({
            field: {
              ...field,
              name,
            },
            hasError: !!error,
            id,
          })}

          {description ? (
            <FormDescription>{description}</FormDescription>
          ) : null}

          <FormError
            message={
              typeof error?.message === "string" ? error.message : undefined
            }
          />
        </div>
      )}
    />
  );
}
