import * as React from "react";
import { Search, X } from "lucide-react";
import { Input, type InputProps } from "./input";
import { cn } from "@/lib/utils/cn";

export interface SearchableInputProps extends Omit<InputProps, "type"> {
  onClear?: () => void;
  wrapperClassName?: string;
}

export const SearchableInput = React.forwardRef<
  HTMLInputElement,
  SearchableInputProps
>(({ className, wrapperClassName, value, onClear, ...props }, ref) => {
  const hasValue = typeof value === "string" && value.length > 0;

  return (
    <div className={cn("relative", wrapperClassName)}>
      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        ref={ref}
        type="search"
        value={value}
        className={cn("pl-9 pr-9", className)}
        {...props}
      />
      {hasValue ? (
        <button
          type="button"
          onClick={onClear}
          className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
});

SearchableInput.displayName = "SearchableInput";
