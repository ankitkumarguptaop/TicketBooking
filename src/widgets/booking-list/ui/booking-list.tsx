"use client";

import { io } from "next/cache";
import { use } from "react";

import type { BookingScope } from "@/entities/booking";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";

import { BookingListPanel } from "./booking-list-panel";

const tabs: { value: BookingScope; label: string }[] = [
  { value: "all", label: "All" },
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
  { value: "cancelled", label: "Cancelled" },
];

export function BookingList() {
  // RTK Query reads the clock when the query starts; keep it out of the prerendered shell.
  use(io());

  return (
    <Tabs defaultValue="all" className="gap-4 md:gap-0">
      <TabsList
        variant="line"
        className="h-auto w-full justify-start gap-5 rounded-none p-0 md:border-b md:border-border md:pb-3"
      >
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="flex-none px-0 text-sm font-medium after:hidden data-active:font-bold data-active:text-primary dark:data-active:text-primary"
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          <BookingListPanel scope={tab.value} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
