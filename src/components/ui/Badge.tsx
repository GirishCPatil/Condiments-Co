import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'credit' | 'payment' | 'neutral' | 'danger' | 'success'
}

export function Badge({ className, variant = 'neutral', ...props }: BadgeProps) {
  const variants = {
    credit: 'bg-danger/20 text-danger border-danger/30',
    payment: 'bg-success/20 text-success border-success/30',
    danger: 'bg-danger/20 text-danger border-danger/30',
    success: 'bg-success/20 text-success border-success/30',
    neutral: 'bg-surface text-foreground border-border'
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
