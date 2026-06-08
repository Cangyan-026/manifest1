"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Play, Pause, Mic, Square, Repeat, Download, Wand2, Music, Loader2, Trash2 } from "lucide-react"
import { audioBufferToWav, fillFrequencyTone, fillNoise } from "@/lib/audio"

interface BgmOption {
  key: string
  label: string
  desc: string
  type: "freq" | "noise"
  freq?: number
}

const BGM_OPTIONS: BgmOption[] = [
  { key: "528", label: "528Hz DNA 修复频", desc: "爱与显化的频率", type: "freq", freq: 528 },
  { key: "432", label: "432Hz 自然共振", desc: "回归内在的平静", type: "freq", freq: 432 },
  { key: "rain", label: "深夜细雨", desc: "温柔的洗涤", type: "noise" },
  { key: "174", label: "林间冥想磬音", desc: "唤醒深层觉知", type: "freq", freq: 174 },
]

const MIX_DURATION = 30 // 生成音频时长（秒）

function formatTime(sec: number) {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, "0")}`
}

export function EnergyPlayer() {
  // BGM
  const [bgm, setBgm] = useState<BgmOption>(BGM_OPTIONS[0])
  const [customUrl, setCustomUrl] = useState("")

  // 文本轨道
  const [affirmationText, setAffirmationText] = useState("")

  // 录音
  const [recording, setRecording] = useState(false)
  const [recordTime, setRecordTime] = useState(0)
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null)
  const recordedBlobRef = useRef<Blob | null>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const streamRef = useRef<MediaStream | null>(null)
  const timerRef = useRef<number | null>(null)

  // 生成与播放
  const [generating, setGenerating] = useState(false)
  const [mixedUrl, setMixedUrl] = useState<string | null>(null)
  const [loop, setLoop] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const audioElRef = useRef<HTMLAudioElement | null>(null)

  /* ----------------------------- 录音逻辑 ----------------------------- */
  const startRecording = useCallback(async () => {
    setErrorMsg("")
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const recorder = new MediaRecorder(stream)
      chunksRef.current = []
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" })
        recordedBlobRef.current = blob
        setRecordedUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev)
          return URL.createObjectURL(blob)
        })
        stream.getTracks().forEach((t) => t.stop())
      }
      recorder.start()
      mediaRecorderRef.current = recorder
      setRecording(true)
      setRecordTime(0)
      timerRef.current = window.setInterval(() => setRecordTime((t) => t + 1), 1000)
    } catch {
      setErrorMsg("无法访问麦克风，请检查浏览器权限后重试。")
    }
  }, [])

  const stopRecording = useCallback(() => {
    mediaRecorderRef.current?.stop()
    setRecording(false)
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const clearRecording = useCallback(() => {
    setRecordedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })
    recordedBlobRef.current = null
    setRecordTime(0)
  }, [])

  /* --------------------------- 混音生成逻辑 --------------------------- */
  const generateMix = useCallback(async () => {
    setErrorMsg("")
    setGenerating(true)
    try {
      const sampleRate = 44100
      const length = sampleRate * MIX_DURATION
      const offline = new OfflineAudioContext(2, length, sampleRate)

      // —— BGM 轨道 ——
      const bgmGain = offline.createGain()
      bgmGain.gain.value = 0.25
      bgmGain.connect(offline.destination)

      if (customUrl.trim()) {
        // 自定义 BGM 链接
        try {
          const res = await fetch(customUrl.trim())
          const arr = await res.arrayBuffer()
          const decoded = await offline.decodeAudioData(arr)
          const src = offline.createBufferSource()
          src.buffer = decoded
          src.loop = true
          src.connect(bgmGain)
          src.start(0)
        } catch {
          throw new Error("自定义 BGM 链接无法加载（可能是跨域限制），请换一个链接或使用内置音源。")
        }
      } else if (bgm.type === "freq" && bgm.freq) {
        fillFrequencyTone(offline, bgm.freq, MIX_DURATION, bgmGain)
      } else {
        fillNoise(offline, MIX_DURATION, bgmGain)
      }

      // —— 人声轨道（录音） ——
      if (recordedBlobRef.current) {
        const arr = await recordedBlobRef.current.arrayBuffer()
        const voiceBuffer = await offline.decodeAudioData(arr)
        const voiceGain = offline.createGain()
        voiceGain.gain.value = 0.9
        voiceGain.connect(offline.destination)
        // 循环铺满整段时长，模拟潜意识重复输入
        let t = 0
        while (t < MIX_DURATION) {
          const src = offline.createBufferSource()
          src.buffer = voiceBuffer
          src.connect(voiceGain)
          src.start(t)
          t += voiceBuffer.duration + 1.5 // 每遍之间留 1.5s 间隔
        }
      }

      const rendered = await offline.startRendering()
      const wavBlob = audioBufferToWav(rendered)
      setMixedUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev)
        return URL.createObjectURL(wavBlob)
      })
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "生成失败，请重试。")
    } finally {
      setGenerating(false)
    }
  }, [bgm, customUrl])

  /* ----------------------------- 播放控制 ----------------------------- */
  const togglePlay = useCallback(() => {
    const el = audioElRef.current
    if (!el) return
    if (playing) {
      el.pause()
    } else {
      void el.play()
    }
  }, [playing])

  useEffect(() => {
    if (audioElRef.current) audioElRef.current.loop = loop
  }, [loop, mixedUrl])

  const download = useCallback(() => {
    if (!mixedUrl) return
    const a = document.createElement("a")
    a.href = mixedUrl
    a.download = `SoulFlow-潜意识音频-${Date.now()}.wav`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }, [mixedUrl])

  // 卸载时清理资源
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
      streamRef.current?.getTracks().forEach((t) => t.stop())
    }
  }, [])

  const canGenerate = !generating && (!!recordedBlobRef.current || !!customUrl.trim() || bgm.type === "freq" || bgm.type === "noise")

  return (
    <div className="flex flex-col gap-5">
      {/* —— BGM 模块 —— */}
      <section className="flex flex-col gap-3">
        <h4 className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <Music className="size-3.5 text-primary" aria-hidden="true" />
          背景疗愈音
        </h4>
        <div className="grid grid-cols-2 gap-2.5">
          {BGM_OPTIONS.map((option) => {
            const isActive = option.key === bgm.key && !customUrl.trim()
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => {
                  setBgm(option)
                  setCustomUrl("")
                }}
                className={`flex flex-col items-start gap-0.5 rounded-2xl px-4 py-3 text-left transition ${
                  isActive
                    ? "bg-primary/25 ring-1 ring-primary/50"
                    : "bg-input ring-1 ring-border hover:bg-secondary/60"
                }`}
              >
                <span className="text-sm font-medium text-foreground">{option.label}</span>
                <span className="text-[11px] text-muted-foreground">{option.desc}</span>
              </button>
            )
          })}
        </div>
        <input
          value={customUrl}
          onChange={(e) => setCustomUrl(e.target.value)}
          placeholder="或粘贴自定义 BGM 音频链接..."
          className="w-full rounded-2xl bg-input px-4 py-2.5 text-sm text-foreground outline-none ring-1 ring-border placeholder:text-muted-foreground focus:ring-primary/50"
        />
      </section>

      {/* —— 肯定语录入：文本轨道 —— */}
      <section className="flex flex-col gap-3">
        <h4 className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <Wand2 className="size-3.5 text-primary" aria-hidden="true" />
          肯定语 · 文本轨道
        </h4>
        <textarea
          value={affirmationText}
          onChange={(e) => setAffirmationText(e.target.value)}
          rows={3}
          placeholder="在此输入或粘贴你的肯定语，作为录制时的念诵脚本..."
          className="w-full resize-none rounded-2xl bg-input px-4 py-3 text-sm leading-relaxed text-foreground outline-none ring-1 ring-border placeholder:text-muted-foreground focus:ring-primary/50"
        />
      </section>

      {/* —— 肯定语录入：人声轨道 —— */}
      <section className="flex flex-col gap-3">
        <h4 className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <Mic className="size-3.5 text-primary" aria-hidden="true" />
          肯定语 · 人声轨道
        </h4>
        <div className="flex flex-col gap-3 rounded-2xl bg-input p-4 ring-1 ring-border">
          <div className="flex items-center gap-3">
            {!recording ? (
              <button
                type="button"
                onClick={startRecording}
                className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                <Mic className="size-4" aria-hidden="true" />
                录制我的高频声音
              </button>
            ) : (
              <button
                type="button"
                onClick={stopRecording}
                className="flex items-center gap-2 rounded-full bg-destructive px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                <Square className="size-4 fill-current" aria-hidden="true" />
                停止录制
              </button>
            )}

            {recording && (
              <div className="flex items-center gap-2 text-sm text-foreground">
                <span className="size-2.5 animate-pulse rounded-full bg-destructive" aria-hidden="true" />
                <span className="font-mono tabular-nums">{formatTime(recordTime)}</span>
                {/* 简易波形动画 */}
                <span className="flex items-end gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      className="w-1 rounded-full bg-primary"
                      style={{
                        height: `${8 + (i % 3) * 6}px`,
                        animation: `float-soft 0.6s ease-in-out ${i * 0.12}s infinite`,
                      }}
                    />
                  ))}
                </span>
              </div>
            )}
          </div>

          {recordedUrl && !recording && (
            <div className="flex items-center gap-3">
              <audio src={recordedUrl} controls className="h-9 w-full max-w-[260px]" />
              <button
                type="button"
                onClick={clearRecording}
                aria-label="删除录音"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/60 text-muted-foreground transition hover:text-foreground"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* —— 生成按钮 —— */}
      <button
        type="button"
        onClick={generateMix}
        disabled={!canGenerate}
        className="flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
      >
        {generating ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            正在融合你的潜意识音频...
          </>
        ) : (
          <>
            <Wand2 className="size-4" aria-hidden="true" />
            生成专属 Sub 潜意识音频
          </>
        )}
      </button>

      {errorMsg && (
        <p className="rounded-2xl bg-destructive/15 px-4 py-2.5 text-center text-xs text-foreground">{errorMsg}</p>
      )}

      {/* —— 生成结果播放器 —— */}
      {mixedUrl && (
        <div className="glass flex flex-col gap-5 rounded-3xl px-6 py-6" style={{ animation: "fade-up 0.5s ease both" }}>
          <p className="text-center text-sm text-card-foreground">你的专属潜意识音频已生成 ✦</p>

          <div className="flex items-center justify-center gap-4">
            {/* 脉动光环 + 播放 */}
            <div className="relative flex size-20 items-center justify-center">
              <span
                className={`absolute inset-0 rounded-full bg-primary/30 ${playing ? "animate-ping" : ""}`}
                style={{ animationDuration: "2.5s" }}
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "暂停" : "播放"}
                className="relative flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:scale-105"
              >
                {playing ? <Pause className="size-7" aria-hidden="true" /> : <Play className="ml-1 size-7" aria-hidden="true" />}
              </button>
            </div>
          </div>

          <audio
            ref={audioElRef}
            src={mixedUrl}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="hidden"
          />

          <div className="flex items-center justify-center gap-3">
            {/* 循环开关 */}
            <button
              type="button"
              onClick={() => setLoop((v) => !v)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition ${
                loop ? "bg-primary/25 text-foreground ring-1 ring-primary/50" : "bg-input text-muted-foreground ring-1 ring-border"
              }`}
            >
              <Repeat className="size-3.5" aria-hidden="true" />
              循环播放{loop ? "已开启" : "已关闭"}
            </button>

            {/* 下载 */}
            <button
              type="button"
              onClick={download}
              className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-medium text-accent-foreground transition hover:opacity-90"
            >
              <Download className="size-3.5" aria-hidden="true" />
              下载保存到设备
            </button>
          </div>
          <p className="text-center text-[11px] text-muted-foreground">
            建议在睡前或冥想时循环播放，让高频信息温柔融入潜意识。
          </p>
        </div>
      )}
    </div>
  )
}
