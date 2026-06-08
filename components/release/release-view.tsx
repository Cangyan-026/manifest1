"use client"

import { useCallback, useState } from "react"
import { Wind, Brain } from "lucide-react"
import { ModuleHeader } from "@/components/module-header"
import { PanelCard } from "@/components/panel-card"
import { BeliefWorkshop } from "@/components/release/belief-workshop"

interface Mood {
  key: string
  label: string
  color: string
}

const MOODS: Mood[] = [
  { key: "anxious", label: "焦虑", color: "oklch(0.75 0.1 90)" },
  { key: "angry", label: "愤怒", color: "oklch(0.65 0.18 25)" },
  { key: "sad", label: "悲伤", color: "oklch(0.7 0.09 250)" },
  { key: "calm", label: "平静", color: "oklch(0.78 0.08 160)" },
]

interface Bubble {
  id: number
  left: number
  size: number
  drift: number
  duration: number
}

function ReleaseBubbles() {
  const [mood, setMood] = useState<Mood>(MOODS[0])
  const [text, setText] = useState("")
  const [bubbles, setBubbles] = useState<Bubble[]>([])
  const [released, setReleased] = useState(false)

  const release = useCallback(() => {
    if (!text.trim()) return
    const newBubbles: Bubble[] = Array.from({ length: 14 }).map((_, i) => ({
      id: Date.now() + i,
      left: 10 + Math.random() * 80,
      size: Math.random() * 40 + 20,
      drift: (Math.random() - 0.5) * 100,
      duration: Math.random() * 1.5 + 2.5,
    }))
    setBubbles(newBubbles)
    setReleased(true)
    setText("")
    window.setTimeout(() => setBubbles([]), 4500)
    window.setTimeout(() => setReleased(false), 4500)
  }, [text])

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">此刻，你的心是什么感受？</p>
      <div className="flex flex-wrap gap-3">
        {MOODS.map((m) => {
          const isActive = m.key === mood.key
          return (
            <button
              key={m.key}
              type="button"
              onClick={() => setMood(m)}
              className="group flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium transition"
              style={{
                background: isActive ? m.color : "var(--input)",
                color: isActive ? "oklch(0.2 0.03 285)" : "var(--foreground)",
                boxShadow: isActive ? `0 0 24px ${m.color}` : "none",
              }}
            >
              <span
                className="size-3 rounded-full transition group-hover:scale-110"
                style={{ background: m.color, boxShadow: `0 0 8px ${m.color}` }}
                aria-hidden="true"
              />
              {m.label}
            </button>
          )
        })}
      </div>

      <div className="relative flex flex-col gap-4 overflow-hidden rounded-2xl">
        <div className="pointer-events-none absolute inset-0 z-10">
          {bubbles.map((b) => (
            <span
              key={b.id}
              className="absolute bottom-10 rounded-full"
              style={{
                left: `${b.left}%`,
                width: `${b.size}px`,
                height: `${b.size}px`,
                background: `radial-gradient(circle at 30% 30%, oklch(1 0 0 / 0.5), ${mood.color} 70%)`,
                boxShadow: `0 0 16px ${mood.color}`,
                animation: `bubble-rise ${b.duration}s ease-in forwards`,
                ["--drift" as string]: `${b.drift}px`,
              }}
            />
          ))}
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          placeholder="在这里写下带给你负能量的所有人和事，它们将被宇宙净化……"
          className="w-full resize-none rounded-2xl bg-input px-4 py-3 text-base leading-relaxed text-foreground outline-none ring-1 ring-border placeholder:text-muted-foreground focus:ring-primary/40"
        />

        <button
          type="button"
          onClick={release}
          disabled={!text.trim()}
          className="group flex items-center justify-center gap-2 self-center rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
        >
          <Wind className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          一键释放
        </button>

        {released && (
          <p className="text-center text-sm text-primary">✦ 它们已化作气泡升起，被宇宙温柔地净化了 ✦</p>
        )}
      </div>
    </div>
  )
}

export function ReleaseView() {
  return (
    <div className="flex flex-col gap-6">
      <ModuleHeader
        title="情绪觉察与释放"
        en="Emotional Release"
        desc="看见情绪，接纳它，再温柔地把它交给宇宙净化。"
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <PanelCard icon={Wind} title="原始释放气泡" subtitle="选择情绪，把负能量交给宇宙">
          <ReleaseBubbles />
        </PanelCard>

        <PanelCard icon={Brain} title="MD 信念修正工坊" subtitle="觉察限制性念头，重塑赋能信念">
          <BeliefWorkshop />
        </PanelCard>
      </div>
    </div>
  )
}
