"use client"

import { useState } from "react"
import { DonationCard } from "@/components/donation-card"
import { DonationDetail } from "@/components/donation-detail"
import { useDonations, type DonationItem, type DonationStatus } from "@/lib/donations-store"

const FILTER_TABS: { label: string; value: "all" | DonationStatus }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Claimed", value: "claimed" },
  { label: "Pending", value: "pending" },
]

export function DonationsList() {
  const { donations } = useDonations()
  const [filter, setFilter] = useState<"all" | DonationStatus>("all")
  const [selectedDonation, setSelectedDonation] = useState<DonationItem | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const filtered =
    filter === "all"
      ? donations
      : donations.filter((d) => d.status === filter)

  const handleSelect = (donation: DonationItem) => {
    setSelectedDonation(donation)
    setDetailOpen(true)
  }

  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-foreground">Your Donations</h2>
        <span className="text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="mb-4 flex gap-2" role="tablist" aria-label="Filter donations">
        {FILTER_TABS.map((tab) => {
          const count =
            tab.value === "all"
              ? donations.length
              : donations.filter((d) => d.status === tab.value).length
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={filter === tab.value}
              onClick={() => setFilter(tab.value)}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                filter === tab.value
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              {tab.label}
              <span
                className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-bold ${
                  filter === tab.value
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Donation Cards */}
      <div className="flex flex-col gap-3">
        {filtered.map((donation) => (
          <DonationCard
            key={donation.id}
            donation={donation}
            onSelect={handleSelect}
          />
        ))}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed bg-card py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <span className="text-xl" role="img" aria-label="No items">
                {"\uD83C\uDF3F"}
              </span>
            </div>
            <p className="text-sm font-medium text-foreground">No donations found</p>
            <p className="text-xs text-muted-foreground">
              {filter === "all"
                ? "Post your first item to get started"
                : `No ${filter} donations right now`}
            </p>
          </div>
        )}
      </div>

      <DonationDetail
        donation={selectedDonation}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </section>
  )
}
