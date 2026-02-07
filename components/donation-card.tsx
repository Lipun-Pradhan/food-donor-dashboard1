"use client"

import { MapPin, Clock, MoreVertical, CheckCircle2, Truck, RotateCcw, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { DonationItem, DonationStatus } from "@/lib/donations-store"
import { useDonations } from "@/lib/donations-store"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "sonner"

const statusConfig: Record<DonationStatus, { label: string; className: string }> = {
  active: {
    label: "Active",
    className: "border-primary/30 bg-primary/10 text-primary hover:bg-primary/10",
  },
  claimed: {
    label: "Claimed",
    className: "border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-50",
  },
  pending: {
    label: "Pending Pickup",
    className: "border-yellow-300 bg-yellow-50 text-yellow-700 hover:bg-yellow-50",
  },
}

function getCategoryEmoji(category: string): string {
  const map: Record<string, string> = {
    produce: "\uD83E\uDD66",
    bakery: "\uD83C\uDF5E",
    dairy: "\uD83E\uDDC0",
    prepared: "\uD83C\uDF72",
    canned: "\uD83E\uDD6B",
    beverages: "\uD83E\uDDC3",
  }
  return map[category] ?? "\uD83C\uDF7D\uFE0F"
}

interface DonationCardProps {
  donation: DonationItem
  onSelect: (donation: DonationItem) => void
}

export function DonationCard({ donation, onSelect }: DonationCardProps) {
  const { updateStatus, deleteDonation } = useDonations()
  const config = statusConfig[donation.status]

  const handleStatusChange = (newStatus: DonationStatus) => {
    updateStatus(donation.id, newStatus)
    const labels: Record<DonationStatus, string> = {
      active: "reactivated",
      claimed: "marked as claimed",
      pending: "set to pending pickup",
    }
    toast.success(`"${donation.name}" ${labels[newStatus]}`)
  }

  const handleDelete = () => {
    deleteDonation(donation.id)
    toast.success(`"${donation.name}" removed`)
  }

  return (
    <div className="group flex w-full items-center gap-3 rounded-xl border bg-card p-4 transition-all hover:shadow-md">
      <button
        type="button"
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
        onClick={() => onSelect(donation)}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-lg">
          {getCategoryEmoji(donation.category)}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate font-semibold text-foreground">
              {donation.name}
            </h3>
            <Badge
              variant="outline"
              className={cn("shrink-0 text-[11px]", config.className)}
            >
              {config.label}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{donation.quantity}</p>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {donation.location}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {donation.expiresIn}
            </span>
          </div>
        </div>
      </button>

      <DropdownMenu>
        <DropdownMenuTrigger
          className="shrink-0 rounded-lg p-1.5 text-muted-foreground opacity-0 transition-opacity hover:bg-accent hover:text-foreground group-hover:opacity-100 focus:opacity-100"
          aria-label={`Actions for ${donation.name}`}
        >
          <MoreVertical className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          {donation.status !== "active" && (
            <DropdownMenuItem onClick={() => handleStatusChange("active")}>
              <RotateCcw className="h-4 w-4" />
              Set as Active
            </DropdownMenuItem>
          )}
          {donation.status !== "claimed" && (
            <DropdownMenuItem onClick={() => handleStatusChange("claimed")}>
              <CheckCircle2 className="h-4 w-4" />
              Mark as Claimed
            </DropdownMenuItem>
          )}
          {donation.status !== "pending" && (
            <DropdownMenuItem onClick={() => handleStatusChange("pending")}>
              <Truck className="h-4 w-4" />
              Set Pending Pickup
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={handleDelete}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
            Remove Donation
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
