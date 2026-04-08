"use client";

import * as React from "react";
import * as Popover from "@radix-ui/react-popover";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { DayPicker, Matcher } from "react-day-picker";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import "react-day-picker/style.css";
import { DatePickerDropdown } from "./date-picker-dropdown";

export type DateInputProps = {
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
  triggerClassName?: string;
  calendarClassName?: string;
  allowClear?: boolean;
  startMonth?: Date;
  endMonth?: Date;
  reverseYears?: boolean;
};

export function DateInput({
  value,
  onChange,
  placeholder = "Select date",
  disabled,
  minDate,
  maxDate,
  className,
  triggerClassName,
  calendarClassName,
  allowClear = true,
  startMonth,
  endMonth,
  reverseYears = true,
}: DateInputProps) {
  const [open, setOpen] = React.useState(false);

  const label = value ? format(value, "dd MMM yyyy") : placeholder;

  const hiddenMatchers: Matcher[] = [];
  if (minDate) hiddenMatchers.push({ before: minDate });
  if (maxDate) hiddenMatchers.push({ after: maxDate });

  const calendarStartMonth =
    startMonth ?? minDate ?? new Date(new Date().getFullYear() - 100, 0, 1);

  const calendarEndMonth =
    endMonth ?? maxDate ?? new Date(new Date().getFullYear() + 5, 11, 31);

  return (
    <div className={cn("space-y-2", className)}>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <div className="relative">
          <Popover.Trigger asChild>
            <Button
              type="button"
              variant="outline"
              disabled={disabled}
              className={cn(
                "w-full justify-between text-left font-normal",
                !value && "text-muted-foreground",
                triggerClassName,
              )}
            >
              <span className="truncate">{label}</span>

              {allowClear && value && !disabled ? (
                <span
                  role="button"
                  title="Clear date"
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange?.(undefined);
                  }}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-sm text-muted-foreground transition-all duration-200 hover:bg-accent hover:text-accent-foreground"
                >
                  <X className="h-4 w-4" />
                </span>
              ) : (
                <CalendarIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
              )}
            </Button>
          </Popover.Trigger>
        </div>

        <Popover.Portal>
          <Popover.Content
            sideOffset={8}
            align="start"
            className={cn(
              "z-50 w-(--radix-popover-trigger-width) min-w-(--radix-popover-trigger-width)",
              "max-w-[min(100vw-2rem,var(--radix-popover-trigger-width))]",
              "rounded-lg border bg-popover p-3 text-popover-foreground shadow-md",
            )}
          >
            <DayPicker
              mode="single"
              selected={value}
              onSelect={(date) => {
                onChange?.(date);
                if (date) setOpen(false);
              }}
              startMonth={calendarStartMonth}
              endMonth={calendarEndMonth}
              hidden={hiddenMatchers.length > 0 ? hiddenMatchers : undefined}
              captionLayout="dropdown"
              navLayout="after"
              reverseYears={reverseYears}
              fixedWeeks
              showOutsideDays
              className={cn("rdp-custom", calendarClassName)}
              components={{
                Dropdown: DatePickerDropdown,
                Chevron: ({ orientation, className }) =>
                  orientation === "left" ? (
                    <ChevronLeft className={cn("h-4 w-4", className)} />
                  ) : (
                    <ChevronRight className={cn("h-4 w-4", className)} />
                  ),
              }}
            />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
