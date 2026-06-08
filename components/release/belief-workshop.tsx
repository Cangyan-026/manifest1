"use client"

import { useState } from "react"
import { ArrowRight, Sparkles } from "lucide-react"

interface BeliefPair {
  id: number
  old: string
  fresh: string
}

export function BeliefWorkshop() {
  const [oldBelief, setOldBelief] = useState("")
  const [newBelief, setNewBelief] = useState("")
  const [pairs, setPairs] = useState<BeliefPair[]>([])
  const [justAdded, setJustAdded] = useState(false)

  const hasAwareness = oldBelief.trim().length > 0

  const confirm = () => {
    if (!oldBelief.trim() || !newBelief.trim()) return
    const pair: BeliefPair = {
      id: Date.now(),
      old: oldBelief.trim(),
      fresh: newBelief.trim(),
    }
    setPairs((prev) => [pair, ...prev])
    setOldBelief("")
    setNewBelief("")
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 2200)
  }

  return (
    <div className="flex flex-col gap-5">
      {/* 流动重塑过程 */}
      <div className="flex flex-col gap-4">
        {/* 步骤一：觉察 */}
        <div className="flex flex-col gap-2 rounded-2xl bg-card/40 p-4 ring-1 ring-border/60">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-muted-foreground/15 text-xs font-medium text-muted-foreground">
              1
            </span>
            <span className="font-serif text-sm text-foreground">觉察到的限制性念头</span>
          </div>
          <input
            value={oldBelief}
            onChange={(e) => setOldBelief(e.target.value)}
            placeholder="我害怕/我不足/我不配..."
            className="w-full rounded-xl bg-input px-4 py-2.5 text-base text-foreground outline-none ring-1 ring-border placeholder:text-muted-foreground/80 focus:ring-primary/40"
          />
        </div>

        {/* 流动箭头：仅在有觉察后浮现 */}
        <div
          className={`flex items-center justify-center transition-all duration-500 ${
            hasAwareness ? "max-h-12 opacity-100" : "max-h-0 overflow-hidden opacity-0"
          }`}
        >
          <span className="flex items-center gap-2 text-xs text-primary">
            <span className="h-px w-8 bg-primary/40" />
            温柔地重塑它
            <ArrowRight className="size-4 animate-pulse" aria-hidden="true" />
          </span>
        </div>

        {/* 步骤二：修正，输入后自动浮现 */}
        <div
          className={`flex flex-col gap-2 rounded-2xl p-4 ring-1 transition-all duration-500 ${
            hasAwareness
              ? "max-h-72 opacity-100 ring-primary/30"
              : "pointer-events-none max-h-0 overflow-hidden p-0 opacity-0 ring-transparent"
          }`}
          style={{
            background: hasAwareness ? "oklch(0.62 0.14 300 / 0.12)" : "transparent",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-primary/25 text-xs font-medium text-primary">
              2
            </span>
            <span className="font-serif text-sm text-foreground">重塑后的赋能信念</span>
          </div>
          <textarea
            value={newBelief}
            onChange={(e) => setNewBelief(e.target.value)}
            rows={2}
            placeholder="真实的我其实是/我拥有/我值得..."
            className="w-full resize-none rounded-xl bg-input px-4 py-2.5 text-base leading-relaxed text-foreground outline-none ring-1 ring-border placeholder:text-muted-foreground/80 focus:ring-primary/40"
          />
          <button
            type="button"
            onClick={confirm}
            disabled={!oldBelief.trim() || !newBelief.trim()}
            className="group flex items-center justify-center gap-2 self-end rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
          >
            <Sparkles className="size-4 transition-transform group-hover:scale-110" aria-hidden="true" />
            确认修正并内化
          </button>
        </div>
      </div>

      {justAdded && (
        <p className="text-center text-sm text-primary">✦ 这个新信念已被你温柔地内化 ✦</p>
      )}

      {/* 修正记录列表 */}
      {pairs.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-xs tracking-wide text-muted-foreground">已修正 {pairs.length} 个信念</p>
          <ul className="flex flex-col gap-3">
            {pairs.map((p) => (
              <li
                key={p.id}
                className="flex flex-col gap-3 rounded-2xl bg-card/40 p-4 ring-1 ring-border/60 sm:flex-row sm:items-center"
              >
                <span className="flex-1 rounded-xl bg-muted-foreground/10 px-3 py-2 text-sm text-muted-foreground line-through decoration-muted-foreground/40">
                  旧 · {p.old}
                </span>
                <ArrowRight className="size-4 shrink-0 self-center text-primary" aria-hidden="true" />
                <span
                  className="flex-1 rounded-xl px-3 py-2 text-sm text-foreground"
                  style={{ background: "oklch(0.62 0.14 300 / 0.16)" }}
                >
                  新 · {p.fresh}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
