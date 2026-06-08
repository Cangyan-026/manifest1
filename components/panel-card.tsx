"use client"

import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

interface PanelCardProps {
  icon: LucideIcon
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export function PanelCard({ icon: Icon, title, subtitle, children, className = "" }: PanelCardProps) {
  return (
    <section className={`glass flex flex-col gap-4 rounded-3xl p-5 sm:p-6 ${className}`}>
      <header className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-2xl bg-primary/20">
          <Icon className="size-5 text-primary" aria-hidden="true" />
        </span>
        <div className="flex flex-col leading-tight">
          <h3 className="font-serif text-lg font-medium text-foreground">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      </header>
      <div className="flex-1">{children}</div>
    </section>
  )
}
