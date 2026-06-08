"use client"

import { useState } from "react"
import { BookHeart, Feather } from "lucide-react"

interface JournalEntry {
  id: number
  keywords: string
  body: string
  date: string
}

export function IdealSelfJournal() {
  const [keywords, setKeywords] = useState("")
  const [body, setBody] = useState("")
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [sealing, setSealing] = useState(false)

  const seal = () => {
    if (!keywords.trim() && !body.trim()) return
    setSealing(true)
    const entry: JournalEntry = {
      id: Date.now(),
      keywords: keywords.trim(),
      body: body.trim(),
      date: new Date().toLocaleDateString("zh-CN", { month: "long", day: "numeric" }),
    }
    window.setTimeout(() => {
      setEntries((prev) => [entry, ...prev])
      setKeywords("")
      setBody("")
      setSealing(false)
    }, 700)
  }

  return (
    <div className="flex flex-col gap-5">
      {/* 手账本书写区 */}
      <div
        className="relative overflow-hidden rounded-2xl p-5 ring-1 ring-border/60"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.32 0.05 290 / 0.5), oklch(0.26 0.04 285 / 0.35))",
        }}
      >
        {/* 手账装订线 */}
        <div
          className="pointer-events-none absolute left-7 top-0 h-full w-px"
          style={{ background: "oklch(0.7 0.08 320 / 0.25)" }}
          aria-hidden="true"
        />
        <div className="flex flex-col gap-4 pl-6">
          <label className="flex flex-col gap-2">
            <span className="font-serif text-sm text-primary">理想版本的关键词 · 特质</span>
            <input
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="我理想版本的关键词/特质（如：丰盛、平静、充满创造力）..."
              className="w-full rounded-xl bg-input px-4 py-2.5 text-base text-foreground outline-none ring-1 ring-border placeholder:text-muted-foreground/80 focus:ring-primary/40"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-serif text-sm text-primary">理想版本的你的一天</span>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              placeholder="像“理想版本的你”那样，写下你此刻的一天..."
              className="w-full resize-none rounded-xl bg-input px-4 py-3 text-base leading-relaxed text-foreground outline-none ring-1 ring-border placeholder:text-muted-foreground/80 focus:ring-primary/40"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(transparent, transparent 31px, oklch(0.7 0.06 320 / 0.12) 32px)",
                lineHeight: "32px",
              }}
            />
          </label>

          <button
            type="button"
            onClick={seal}
            disabled={sealing || (!keywords.trim() && !body.trim())}
            className="group flex items-center justify-center gap-2 self-end rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
          >
            <Feather className={`size-4 transition-transform ${sealing ? "animate-pulse" : "group-hover:rotate-12"}`} aria-hidden="true" />
            {sealing ? "封存中…" : "封存于宇宙"}
          </button>
        </div>
      </div>

      {/* 已封存的手账 */}
      {entries.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-xs tracking-wide text-muted-foreground">已封存 {entries.length} 篇 · 理想自我手账</p>
          <div className="flex flex-col gap-3">
            {entries.map((e) => (
              <article
                key={e.id}
                className="rounded-2xl bg-card/40 p-4 ring-1 ring-border/60 transition hover:ring-primary/30"
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 font-serif text-sm text-primary">
                    <BookHeart className="size-4" aria-hidden="true" />
                    {e.keywords || "理想的我"}
                  </span>
                  <time className="text-xs text-muted-foreground">{e.date}</time>
                </div>
                {e.body && <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/85">{e.body}</p>}
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
