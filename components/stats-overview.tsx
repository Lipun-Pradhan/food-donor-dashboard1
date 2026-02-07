"use client"

import { Package, HandHeart, Clock } from "lucide-react"
import { useDonations } from "@/lib/donations-store"

export function StatsOverview() {
  const { donations } = useDonations()

  const activeCount = donations.filter((d) => d.status === "active").length
  const claimedCount = donations.filter((d) => d.status === "claimed").length
  const pendingCount = donations.filter((d) => d.status === "pending").length

  const stats = [
    {
      label: "Active",
      value: activeCount,
      icon: Package,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Claimed",
      value: claimedCount,
      icon: HandHeart,
      color: "text-accent-foreground",
      bgColor: "bg-accent",
    },
    {
      label: "Pending",
      value: pendingCount,
      icon: Clock,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
  ]

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col items-center gap-1 rounded-xl border bg-card p-3 text-center transition-shadow hover:shadow-md"
        >
          <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${stat.bgColor}`}>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </div>
          <span className="text-2xl font-bold text-foreground">{stat.value}</span>
          <span className="text-xs text-muted-foreground">{stat.label}</span>
        </div>
      ))}
    </div>
  )
}
