"use client"

import { useCallback, useState } from "react"
import { Sparkles, Wand2, Copy, Check } from "lucide-react"

// 主题词库：根据关键词匹配对应的能量意象，生成更具针对性的肯定语
type Theme = {
  match: string[]
  templates: ((kw: string) => string)[]
}

const THEMES: Theme[] = [
  {
    match: ["财", "钱", "富", "丰盛", "金", "事业", "成功", "事業"],
    templates: [
      (kw) => `金色的丰盛能量正穿过我的每一个细胞，${kw}如潮水般自然涌向我，我张开双手坦然接收。`,
      (kw) => `我就是财富的磁场本身，宇宙的银行永远为我敞开，${kw}是我与生俱来的权利。`,
      (kw) => `当我安住于内在的富足，外在的${kw}便会以超乎想象的方式显化，我值得拥有一切美好。`,
    ],
  },
  {
    match: ["爱", "真爱", "情", "伴侣", "关系", "婚", "桃花"],
    templates: [
      (kw) => `我先成为爱本身，于是${kw}循着我的光而来，我们的相遇是宇宙温柔的安排。`,
      (kw) => `我的心是一座盛开的花园，${kw}正沿着芬芳的小径走向我，被深深看见、深深珍惜。`,
      (kw) => `我值得被毫无保留地爱着，${kw}此刻正与我同频共振，灵魂彼此呼应。`,
    ],
  },
  {
    match: ["平静", "安", "宁", "焦虑", "放松", "情绪", "心"],
    templates: [
      (kw) => `我深深吸气，让${kw}如月光般洒满全身，每一次呼吸都把我带回宁静的中心。`,
      (kw) => `我允许一切发生，也允许一切流走，${kw}是我灵魂最自然的状态。`,
      (kw) => `此刻我是安全的，我被宇宙温柔地托住，${kw}从我的内在缓缓升起，无可撼动。`,
    ],
  },
  {
    match: ["健康", "身体", "活力", "疗愈", "康复", "能量"],
    templates: [
      (kw) => `生命的光正流经我的血脉，${kw}在我体内自然重建，我的身体智慧而充满力量。`,
      (kw) => `我感恩我的身体，它正以惊人的智慧回归${kw}，每一个细胞都在欢唱。`,
      (kw) => `我吸入纯净的能量，呼出所有沉重，${kw}是我生命绽放的底色。`,
    ],
  },
]

// 通用模板：当无法匹配具体主题时使用
const GENERIC: ((kw: string) => string)[] = [
  (kw) => `我所渴望的「${kw}」正在以最完美的时机向我走来，我信任宇宙的安排。`,
  (kw) => `我是「${kw}」的创造者，我的意念是种子，宇宙是肥沃的土壤，显化必然发生。`,
  (kw) => `我配得上「${kw}」，我张开双臂，坦然接收生命所有的丰盈与美好。`,
]

function generateAffirmations(keyword: string): string[] {
  const kw = keyword.trim()
  if (!kw) return []
  const theme = THEMES.find((t) => t.match.some((m) => kw.includes(m)))
  const templates = theme ? theme.templates : GENERIC
  return templates.map((fn) => fn(kw))
}

export function AffirmationGenerator() {
  const [keyword, setKeyword] = useState("")
  const [results, setResults] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const request = useCallback(() => {
    if (!keyword.trim()) return
    setLoading(true)
    setResults([])
    // 模拟"宇宙赋能"的思考过程
    window.setTimeout(() => {
      setResults(generateAffirmations(keyword))
      setLoading(false)
    }, 900)
  }, [keyword])

  const copy = useCallback(async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(index)
      window.setTimeout(() => setCopiedIndex(null), 1800)
    } catch {
      // 忽略复制失败
    }
  }, [])

  return (
    <div className="flex h-full flex-col gap-5">
      {/* 输入区 */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 rounded-2xl bg-input px-4 py-1 ring-1 ring-border focus-within:ring-primary/50">
          <Sparkles className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && request()}
            placeholder="输入你当前最想显化的事物（例如：财富丰盛、真爱显化、内心平静、健康活力）..."
            className="w-full bg-transparent py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>
        <button
          type="button"
          onClick={request}
          disabled={!keyword.trim() || loading}
          className="group flex items-center justify-center gap-2 self-center rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
        >
          <Wand2
            className={`size-4 transition-transform ${loading ? "animate-pulse" : "group-hover:rotate-12"}`}
            aria-hidden="true"
          />
          {loading ? "正在连接宇宙能量..." : "请求宇宙赋能"}
        </button>
      </div>

      {/* 结果展示区 */}
      <div className="flex flex-1 flex-col gap-3">
        {loading && (
          <div className="flex flex-1 items-center justify-center py-8 text-center text-sm text-muted-foreground">
            <span className="animate-pulse">宇宙正在为「{keyword.trim()}」编织专属能量...</span>
          </div>
        )}

        {!loading && results.length === 0 && (
          <div className="flex flex-1 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/10 to-accent/5 px-6 py-10 text-center">
            <p className="text-sm leading-relaxed text-muted-foreground text-balance">
              写下你的渴望，让宇宙为你定制专属的高能量肯定语 ✦
            </p>
          </div>
        )}

        {!loading &&
          results.map((text, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 to-accent/10 px-5 py-5"
              style={{ animation: `fade-up 0.5s ease ${i * 0.12}s both` }}
            >
              <span className="absolute right-4 top-4 font-serif text-3xl leading-none text-primary/30">
                {i + 1}
              </span>
              <p className="pr-8 font-serif text-base leading-relaxed text-card-foreground text-pretty">
                {text}
              </p>
              <button
                type="button"
                onClick={() => copy(text, i)}
                className="mt-3 flex items-center gap-1.5 text-xs text-primary transition hover:opacity-80"
              >
                {copiedIndex === i ? (
                  <>
                    <Check className="size-3.5" aria-hidden="true" />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" aria-hidden="true" />
                    一键复制
                  </>
                )}
              </button>
            </div>
          ))}
      </div>
    </div>
  )
}
