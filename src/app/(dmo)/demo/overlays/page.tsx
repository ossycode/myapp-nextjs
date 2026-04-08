"use client";

import { MoreHorizontal } from "lucide-react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Textarea,
} from "@/components/ui";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";

export default function DmoOverlaysPage() {
  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Overlays"
        description="Dialog, drawer, and dropdown primitives."
      />

      <DemoSection title="Dialog">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Update your information and save changes.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-4 space-y-4">
              <Input placeholder="Full name" />
              <Textarea placeholder="Short bio" />
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DemoSection>

      <DemoSection title="Drawer">
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Open drawer</Button>
          </DrawerTrigger>
          <DrawerContent side="right">
            <DialogTitle></DialogTitle>

            <DrawerHeader>
              <DrawerTitle>Filters</DrawerTitle>
              <DrawerDescription>
                Adjust your filters and apply changes.
              </DrawerDescription>
            </DrawerHeader>

            <div className="mt-4 space-y-4">
              <Input placeholder="Search keyword" />
              <Textarea placeholder="Additional notes" />
            </div>
          </DrawerContent>
        </Drawer>
      </DemoSection>

      <DemoSection title="Dropdown">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              leftIcon={<MoreHorizontal className="h-4 w-4" />}
            >
              Actions
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Project</DropdownMenuLabel>
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked>Pinned</DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </DemoSection>
    </div>
  );
}
