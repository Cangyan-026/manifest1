"use client"

import type React from "react"

import { useCallback, useMemo, useState } from "react"
import { Sparkles, Send, RefreshCw, Stars } from "lucide-react"
import { ModuleHeader } from "@/components/module-header"

// 灵性寄语库，随机展示
const BLESSINGS = [
  "宇宙正以你无法想象的方式爱着你。",
  "你所感恩的一切，都会以更丰盛的形式回到你身边。",
  "此刻的宁静，就是显化的开始。",
  "你值得拥有所有美好，无需向任何人证明。",
  "放下掌控，信任流动，一切都会到来。",
  "你的存在本身，就是这个世界的礼物。",
  "光会找到每一个愿意敞开的心。",
  "当你心怀感恩，匮乏便无处停留。",
  "你内在的平静，正在重塑你的现实。",
  "深呼吸，你正被温柔地承接着。",
]

interface GratitudeEntry {
  id: number
  text: string
  time: string
  top: number
  left: number
}

interface Spark {
  id: number
  left: number
  drift: number
  size: number
  delay: number
}

export function GratitudeJournal() {
  const [blessingIndex, setBlessingIndex] = useState(0)
  const [input, setInput] = useState("")
  const [entries, setEntries] = useState<GratitudeEntry[]>([])
  const [sparks, setSparks] = useState<Spark[]>([])
  const [activeId, setActiveId] = useState<number | null>(null)

  const blessing = BLESSINGS[blessingIndex]

  const refreshBlessing = useCallback(() => {
    setBlessingIndex((prev) => {
      let next = prev
      while (next === prev) next = Math.floor(Math.random() * BLESSINGS.length)
      return next
    })
  }, [])

  const launchSparks = useCallback(() => {
    const newSparks: Spark[] = Array.from({ length: 18 }).map((_, i) => ({
      id: Date.now() + i,
      left: 30 + Math.random() * 40,
      drift: (Math.random() - 0.5) * 120,
      size: Math.random() * 8 + 4,
      delay: Math.random() * 0.4,
    }))
    setSparks(newSparks)
    window.setTimeout(() => setSparks([]), 2600)
  }, [])

  const handleSend = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const text = input.trim()
      if (!text) return

      launchSparks()

      const entry: GratitudeEntry = {
        id: Date.now(),
        text,
        time: new Date().toLocaleString("zh-CN", {
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        top: 12 + Math.random() * 70,
        left: 8 + Math.random() * 80,
      }
      window.setTimeout(() => {
        setEntries((prev) => [entry, ...prev])
      }, 500)
      setInput("")
    },
    [input, launchSparks],
  )

  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString("zh-CN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "long",
      }),
    [],
  )

  const activeEntry = entries.find((e) => e.id === activeId) ?? null

  return (
    <div className="flex flex-col gap-6">
      <ModuleHeader
        title="感恩日记"
        en="Gratitude Journal"
        desc="每一次感恩，都会成为夜空中一颗为你闪耀的星。"
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* 左侧：写日记 */}
        <div className="flex flex-col gap-5">
          <p className="text-xs tracking-[0.2em] text-muted-foreground">{todayLabel}</p>

          {/* 灵性寄语 */}
          <section
            className="glass relative overflow-hidden rounded-3xl px-7 py-8 text-center"
            style={{ animation: "float-soft 6s ease-in-out infinite" }}
          >
            <Sparkles className="mx-auto mb-4 size-5 text-primary" aria-hidden="true" />
            <p className="font-serif text-lg leading-relaxed text-card-foreground text-pretty">{blessing}</p>
            <button
              type="button"
              onClick={refreshBlessing}
              className="mx-auto mt-5 flex items-center gap-1.5 rounded-full bg-secondary px-4 py-1.5 text-xs text-secondary-foreground transition hover:opacity-80"
            >
              <RefreshCw className="size-3" aria-hidden="true" />
              换一句寄语
            </button>
          </section>

          {/* 输入区 */}
          <form onSubmit={handleSend} className="relative">
            <div className="pointer-events-none absolute inset-x-0 -top-4 z-10 flex justify-center">
              {sparks.map((spark) => (
                <span
                  key={spark.id}
                  className="absolute rounded-full bg-starlight"
                  style={{
                    left: `${spark.left}%`,
                    width: `${spark.size}px`,
                    height: `${spark.size}px`,
                    boxShadow: "0 0 12px var(--starlight), 0 0 4px #fff",
                    animation: `star-rise 2.2s ease-out ${spark.delay}s forwards`,
                    ["--drift" as string]: `${spark.drift}px`,
                  }}
                />
              ))}
            </div>

            <div className="glass flex flex-col gap-4 rounded-3xl p-5">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={4}
                placeholder="今天有哪些值得感恩的人或事？写下3件小事，让显化发生..."
                className="w-full resize-none bg-transparent text-base leading-relaxed text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="group flex items-center justify-center gap-2 self-end rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
              >
                <Send
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                发送到宇宙
              </button>
            </div>
          </form>
        </div>

        {/* 右侧：历史感恩星空 */}
        <section className="glass relative min-h-80 overflow-hidden rounded-3xl p-5">
          <div className="mb-3 flex items-center gap-2 text-muted-foreground">
            <Stars className="size-4" aria-hidden="true" />
            <h3 className="text-sm font-medium tracking-wide">历史感恩星空</h3>
          </div>

          {entries.length === 0 ? (
            <div className="flex h-64 items-center justify-center px-6 text-center">
              <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                当你写下第一件感恩的小事，
                <br />
                这片夜空就会亮起属于你的星 ✦
              </p>
            </div>
          ) : (
            <div className="relative h-72">
              {entries.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onMouseEnter={() => setActiveId(entry.id)}
                  onFocus={() => setActiveId(entry.id)}
                  onClick={() => setActiveId(entry.id)}
                  aria-label={`感恩记录：${entry.text}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-starlight transition hover:scale-150"
                  style={{
                    top: `${entry.top}%`,
                    left: `${entry.left}%`,
                    width: "10px",
                    height: "10px",
                    boxShadow: "0 0 14px var(--starlight), 0 0 6px #fff",
                    animation: "twinkle 3.5s ease-in-out infinite",
                  }}
                />
              ))}
            </div>
          )}

          {/* 选中星星的内容浮层 */}
          {activeEntry && (
            <div className="glass absolute inset-x-4 bottom-4 rounded-2xl px-5 py-4">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-card-foreground text-pretty">
                {activeEntry.text}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">{activeEntry.time}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
