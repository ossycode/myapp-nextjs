"use client";

import * as React from "react";
import type { DropdownProps } from "react-day-picker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function DatePickerDropdown(props: DropdownProps) {
  const { value, onChange, options, disabled } = props;

  const selectedValue = value?.toString() ?? "";

  return (
    <Select
      value={selectedValue}
      onValueChange={(nextValue) => {
        const syntheticEvent = {
          target: { value: nextValue },
        } as React.ChangeEvent<HTMLSelectElement>;

        onChange?.(syntheticEvent);
      }}
      disabled={disabled}
    >
      <SelectTrigger className="h-9 min-w-30">
        <SelectValue placeholder="Select" />
      </SelectTrigger>

      <SelectContent>
        {options?.map((option) => {
          if (!option) return null;

          return (
            <SelectItem
              key={String(option.value)}
              value={String(option.value)}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
