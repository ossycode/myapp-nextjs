"use client";

import * as React from "react";

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { AppNavSection } from "@/config/navigation";
import { BrandLogo } from "../shells/brand-logo";
import { AppSidebar } from "../app/app-sidebar";
import { DialogTitle } from "@radix-ui/react-dialog";

type MobileSidebarDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  logoText: string;
  sections: AppNavSection[];
};

export function MobileSidebarDrawer({
  open,
  onOpenChange,
  logoText,
  sections,
}: MobileSidebarDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent
        side="left"
        className="h-full w-[88vw] max-w-[320px] rounded-none border-r p-0"
      >
        <DialogTitle></DialogTitle>
        <div className="flex h-full flex-col bg-background">
          <DrawerHeader className="border-b px-4 py-4 text-left">
            <DrawerTitle className="sr-only">Navigation menu</DrawerTitle>
            <BrandLogo href="/app" text={logoText} />
          </DrawerHeader>

          <div className="flex-1 overflow-y-auto p-3">
            <AppSidebar sections={sections} forceExpanded />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
