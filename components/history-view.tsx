"use client"

import { CheckCircle2, Clock, Trash2 } from "lucide-react"
import { useDonations, type DonationStatus } from "@/lib/donations-store"

function getStatusIcon(status: DonationStatus) {
  switch (status) {
    case "claimed":
      return <CheckCircle2 className="h-4 w-4 text-emerald-600" />
    case "pending":
      return <Clock className="h-4 w-4 text-yellow-600" />
    default:
      return <CheckCircle2 className="h-4 w-4 text-primary" />
  }
}

export function HistoryView() {
  const { notifications } = useDonations()

  return (
    <section className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-balance">Activity History</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          A timeline of all your donation activity.
        </p>
      </div>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed bg-card py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <Clock className="h-5 w-5 text-muted-foreground" />
          </div>
          <p className="text-sm font-medium text-foreground">No activity yet</p>
          <p className="text-xs text-muted-foreground">Your donation history will appear here</p>
        </div>
      ) : (
        <div className="flex flex-col">
          {notifications.map((n, idx) => {
            const isRemoval = n.message.includes("removed")
            return (
              <div key={n.id} className="flex items-start gap-3 py-3">
                <div className="relative flex flex-col items-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                    {isRemoval ? (
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      getStatusIcon("claimed")
                    )}
                  </div>
                  {idx < notifications.length - 1 && (
                    <div className="mt-1 h-full w-px flex-1 bg-border" />
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5 pb-3">
                  <p className="text-sm text-foreground">{n.message}</p>
                  <span className="text-xs text-muted-foreground">{n.time}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
