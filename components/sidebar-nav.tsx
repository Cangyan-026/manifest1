"use client"

import { Sparkles, Waves, BookHeart, Stars } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export type ModuleKey = "manifestation" | "release" | "gratitude"

interface NavItem {
  key: ModuleKey
  label: string
  desc: string
  icon: LucideIcon
}

const NAV_ITEMS: NavItem[] = [
  { key: "manifestation", label: "显化空间", desc: "Manifestation", icon: Sparkles },
  { key: "release", label: "情绪觉察与释放", desc: "Emotional Release", icon: Waves },
  { key: "gratitude", label: "感恩日记", desc: "Gratitude Journal", icon: BookHeart },
]

interface SidebarNavProps {
  active: ModuleKey
  onChange: (key: ModuleKey) => void
}

export function SidebarNav({ active, onChange }: SidebarNavProps) {
  return (
    <nav
      aria-label="主导航"
      className="glass sticky top-4 z-20 flex shrink-0 flex-row gap-2 rounded-3xl p-3 md:top-6 md:h-[calc(100vh-3rem)] md:w-64 md:flex-col md:gap-3 md:p-5"
    >
      {/* 品牌标识 */}
      <div className="hidden items-center gap-2.5 px-2 pb-4 md:flex">
        <span className="flex size-9 items-center justify-center rounded-2xl bg-primary/20">
          <Stars className="size-5 text-primary" aria-hidden="true" />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="font-serif text-lg font-medium text-foreground">SoulFlow</span>
          <span className="text-[10px] tracking-[0.25em] text-muted-foreground">灵性空间</span>
        </div>
      </div>

      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        const isActive = active === item.key
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onChange(item.key)}
            aria-current={isActive ? "page" : undefined}
            className={`group flex flex-1 items-center gap-3 rounded-2xl px-3 py-3 text-left transition md:flex-none ${
              isActive
                ? "bg-primary/25 text-foreground shadow-[inset_0_1px_0_oklch(1_0_0/0.15)]"
                : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
            }`}
          >
            <Icon
              className={`size-5 shrink-0 transition ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`}
              aria-hidden="true"
            />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-medium">{item.label}</span>
              <span className="hidden text-[10px] tracking-[0.2em] opacity-60 md:block">
                {item.desc}
              </span>
            </span>
          </button>
        )
      })}

      <p className="mt-auto hidden px-2 text-center text-[10px] leading-relaxed tracking-widest text-muted-foreground md:block">
        ✦ 愿你被宇宙温柔以待 ✦
      </p>
    </nav>
  )
}
