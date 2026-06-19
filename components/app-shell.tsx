"use client"

import { useState } from "react"
import { BottomNav, type TabKey } from "@/components/bottom-nav"
import { ProfileFeed } from "@/components/profile-feed"
import { SearchView, NotificationsView, MessagesView, ProfileView } from "@/components/tab-views"

export function AppShell({ userName }: { userName: string }) {
  const [tab, setTab] = useState<TabKey>("meet")

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-background">
      <div className="relative min-h-0 flex-1">
        {tab === "meet" && <ProfileFeed userName={userName} />}
        {tab === "search" && <SearchView />}
        {tab === "notifications" && <NotificationsView />}
        {tab === "messages" && <MessagesView />}
        {tab === "profile" && <ProfileView userName={userName} />}
      </div>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  )
}
