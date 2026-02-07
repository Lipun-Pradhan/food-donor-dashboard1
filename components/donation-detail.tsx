"use client"

import { MapPin, Clock, CalendarDays, User, CheckCircle2, Truck, RotateCcw, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { DonationItem, DonationStatus } from "@/lib/donations-store"
import { useDonations } from "@/lib/donations-store"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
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

function getCategoryLabel(category: string): string {
  const map: Record<string, string> = {
    produce: "Produce",
    bakery: "Bakery",
    dairy: "Dairy",
    prepared: "Prepared Foods",
    canned: "Canned Goods",
    beverages: "Beverages",
  }
  return map[category] ?? "Other"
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

interface DonationDetailProps {
  donation: DonationItem | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DonationDetail({ donation, open, onOpenChange }: DonationDetailProps) {
  const { updateStatus, deleteDonation } = useDonations()

  if (!donation) return null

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
    onOpenChange(false)
    toast.success(`"${donation.name}" removed`)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="rounded-t-2xl pb-8">
        <SheetHeader className="text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-xl">
              {getCategoryEmoji(donation.category)}
            </div>
            <div className="flex-1">
              <SheetTitle className="text-lg">{donation.name}</SheetTitle>
              <SheetDescription>
                {getCategoryLabel(donation.category)}
              </SheetDescription>
            </div>
            <Badge
              variant="outline"
              className={cn("text-xs", config.className)}
            >
              {config.label}
            </Badge>
          </div>
        </SheetHeader>

        <div className="mt-6 flex flex-col gap-4">
          {/* Details grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2.5">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="text-sm font-medium text-foreground">{donation.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2.5">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Freshness</p>
                <p className="text-sm font-medium text-foreground">{donation.expiresIn}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2.5">
              <CalendarDays className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Posted</p>
                <p className="text-sm font-medium text-foreground">{donation.postedAt}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2.5">
              <User className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Quantity</p>
                <p className="text-sm font-medium text-foreground">{donation.quantity}</p>
              </div>
            </div>
          </div>

          {/* Claimed info */}
          {donation.claimedBy && (
            <div className="flex items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <div>
                <p className="text-sm font-medium text-emerald-800">
                  Claimed by {donation.claimedBy}
                </p>
                {donation.claimedAt && (
                  <p className="text-xs text-emerald-600">{donation.claimedAt}</p>
                )}
              </div>
            </div>
          )}

          {/* Notes */}
          {donation.notes && (
            <div className="rounded-lg bg-muted/50 p-3">
              <p className="text-xs font-medium text-muted-foreground mb-1">Notes</p>
              <p className="text-sm text-foreground">{donation.notes}</p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col gap-2 pt-2">
            <p className="text-xs font-medium text-muted-foreground">Quick Actions</p>
            <div className="flex gap-2">
              {donation.status !== "active" && (
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-1.5 bg-transparent"
                  onClick={() => handleStatusChange("active")}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reactivate
                </Button>
              )}
              {donation.status !== "claimed" && (
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-1.5 border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800"
                  onClick={() => handleStatusChange("claimed")}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Claimed
                </Button>
              )}
              {donation.status !== "pending" && (
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-1.5 border-yellow-200 bg-yellow-50 text-yellow-700 hover:bg-yellow-100 hover:text-yellow-800"
                  onClick={() => handleStatusChange("pending")}
                >
                  <Truck className="h-3.5 w-3.5" />
                  Pending
                </Button>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 bg-transparent text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={handleDelete}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove Donation
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
