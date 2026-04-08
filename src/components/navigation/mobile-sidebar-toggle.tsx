"use client";

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

type MobileSidebarToggleProps = {
  onClick: () => void;
};

export function MobileSidebarToggle({ onClick }: MobileSidebarToggleProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={onClick}
      className="lg:hidden"
      aria-label="Open navigation menu"
    >
      <Menu className="h-5 w-5" />
    </Button>
  );
}
