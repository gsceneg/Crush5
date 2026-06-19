"use client"

import { profiles } from "@/lib/profiles"
import { Search, Heart, MessageCircle, Star, UserPlus, Settings, MapPin } from "lucide-react"

function ViewHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="px-5 pb-3 pt-6">
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
    </header>
  )
}

export function SearchView() {
  return (
    <div className="no-scrollbar h-full overflow-y-auto pb-6">
      <ViewHeader title="Search" subtitle="Discover people near you" />
      <div className="px-5">
        <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3">
          <Search className="h-5 w-5 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search by name or interest"
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 px-5">
        {profiles.map((p) => (
          <div key={p.id} className="relative overflow-hidden rounded-2xl border border-border">
            <img
              src={p.photos[0] || "/placeholder.svg"}
              alt={`${p.name}'s profile`}
              className="aspect-[3/4] w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-3">
              <p className="text-sm font-semibold">
                {p.name}, {p.age}
              </p>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {p.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function NotificationsView() {
  const items = [
    { id: 1, icon: Heart, tint: "text-primary", who: profiles[0], text: "liked your profile" },
    { id: 2, icon: Star, tint: "text-accent", who: profiles[2], text: "super liked you" },
    { id: 3, icon: MessageCircle, tint: "text-primary", who: profiles[1], text: "sent you a message" },
    { id: 4, icon: UserPlus, tint: "text-accent", who: profiles[3], text: "viewed your profile" },
    { id: 5, icon: Heart, tint: "text-primary", who: profiles[4], text: "liked your profile" },
  ]
  return (
    <div className="no-scrollbar h-full overflow-y-auto pb-6">
      <ViewHeader title="Notifications" subtitle="Your latest activity" />
      <ul className="space-y-2 px-5">
        {items.map((n) => (
          <li
            key={n.id}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3"
          >
            <img
              src={n.who.photos[0] || "/placeholder.svg"}
              alt={n.who.name}
              className="h-12 w-12 rounded-full object-cover"
            />
            <p className="flex-1 text-sm">
              <span className="font-semibold">{n.who.name}</span>{" "}
              <span className="text-muted-foreground">{n.text}</span>
            </p>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary">
              <n.icon className={`h-5 w-5 ${n.tint}`} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function MessagesView() {
  const previews = [
    "Hey! How's your week going?",
    "That hiking spot looks amazing 😍",
    "Haha, I'll hold you to that taco bet",
    "Sunset plans this weekend?",
    "Your dog is the cutest, honestly",
  ]
  return (
    <div className="no-scrollbar h-full overflow-y-auto pb-6">
      <ViewHeader title="Messages" subtitle="Keep the conversation going" />
      <ul className="px-5">
        {profiles.map((p, i) => (
          <li key={p.id}>
            <button className="flex w-full items-center gap-3 border-b border-border/60 py-3 text-left">
              <div className="relative">
                <img
                  src={p.photos[0] || "/placeholder.svg"}
                  alt={p.name}
                  className="h-14 w-14 rounded-full object-cover"
                />
                {i < 2 && (
                  <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-card bg-primary" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{p.name}</p>
                  <span className="text-xs text-muted-foreground">{i + 1}h</span>
                </div>
                <p className="truncate text-sm text-muted-foreground">{previews[i]}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProfileView({ userName }: { userName: string }) {
  const stats = [
    { label: "Likes", value: 128 },
    { label: "Matches", value: 24 },
    { label: "Views", value: 542 },
  ]
  return (
    <div className="no-scrollbar h-full overflow-y-auto pb-6">
      <ViewHeader title="My Profile" />
      <div className="flex flex-col items-center px-5">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-4xl font-bold text-primary-foreground">
          {userName.charAt(0).toUpperCase()}
        </div>
        <h2 className="mt-4 text-xl font-bold">{userName}</h2>
        <p className="text-sm text-muted-foreground">New on Spark</p>

        <div className="mt-6 grid w-full grid-cols-3 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-4 text-center">
              <p className="text-xl font-bold text-primary">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <ul className="mt-6 w-full space-y-2">
          {[
            { icon: Settings, label: "Account settings" },
            { icon: Heart, label: "Dating preferences" },
            { icon: Star, label: "Get Spark Premium" },
          ].map((row) => (
            <li key={row.label}>
              <button className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary">
                  <row.icon className="h-5 w-5 text-foreground" />
                </span>
                <span className="text-sm font-medium">{row.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
