"use client";

import * as React from "react";
import * as Popover from "@radix-ui/react-popover";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "./button";
import { Badge } from "./badge";
import { Input } from "./input";
import { Checkbox } from "./checkbox";

export type MultiSelectOption = {
  label: string;
  value: string;
  keywords?: string[];
  disabled?: boolean;
};

type MultiSelectProps = {
  options: MultiSelectOption[];
  value: string[];
  onValueChange: (value: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  maxVisibleBadges?: number;
  className?: string;
  disabled?: boolean;
};

export function MultiSelect({
  options,
  value,
  onValueChange,
  placeholder = "Select options",
  searchPlaceholder = "Search...",
  emptyText = "No results found.",
  maxVisibleBadges = 3,
  className,
  disabled,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const selectedOptions = options.filter((option) =>
    value.includes(option.value),
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;

    return options.filter((option) => {
      const haystack = [option.label, option.value, ...(option.keywords ?? [])]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [options, query]);

  function toggleOption(nextValue: string) {
    if (value.includes(nextValue)) {
      onValueChange(value.filter((v) => v !== nextValue));
    } else {
      onValueChange([...value, nextValue]);
    }
  }

  function removeOption(nextValue: string) {
    onValueChange(value.filter((v) => v !== nextValue));
  }

  return (
    <div className={cn("space-y-2", className)}>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <Button
            type="button"
            variant="outline"
            className="w-full justify-between"
            disabled={disabled}
          >
            <span
              className={cn(
                "truncate",
                selectedOptions.length === 0 && "text-muted-foreground",
              )}
            >
              {selectedOptions.length === 0
                ? placeholder
                : `${selectedOptions.length} selected`}
            </span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </Button>
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Content
            sideOffset={8}
            align="start"
            className="z-50 w-(--radix-popover-trigger-width) rounded-lg border bg-popover p-2 text-popover-foreground shadow-md"
          >
            <div className="relative mb-2">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="pl-9"
              />
            </div>

            <div className="max-h-64 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="px-2 py-3 text-sm text-muted-foreground">
                  {emptyText}
                </div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((option) => {
                    const checked = value.includes(option.value);

                    return (
                      <label
                        key={option.value}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-sm px-2 py-2 text-sm transition-colors hover:bg-accent",
                          option.disabled && "cursor-not-allowed opacity-50",
                        )}
                      >
                        <Checkbox
                          checked={checked}
                          disabled={option.disabled}
                          onCheckedChange={() => toggleOption(option.value)}
                        />
                        <span className="flex-1">{option.label}</span>
                        {checked ? <Check className="h-4 w-4" /> : null}
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      {selectedOptions.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {selectedOptions.slice(0, maxVisibleBadges).map((option) => (
            <Badge
              key={option.value}
              variant="secondary"
              className="gap-1 pr-1"
            >
              {option.label}
              <button
                type="button"
                onClick={() => removeOption(option.value)}
                className="rounded-full p-0.5 transition hover:bg-black/10 dark:hover:bg-white/10"
                aria-label={`Remove ${option.label}`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}

          {selectedOptions.length > maxVisibleBadges ? (
            <Badge variant="outline">
              +{selectedOptions.length - maxVisibleBadges} more
            </Badge>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
