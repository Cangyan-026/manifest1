"use client"

import type React from "react"
import { useCallback, useRef, useState } from "react"
import { ImagePlus, Link2, X, Quote } from "lucide-react"

interface VisionItem {
  id: number
  src: string
  declaration: string
}

export function VisionBoard() {
  const [items, setItems] = useState<VisionItem[]>([])
  const [url, setUrl] = useState("")
  const [declaration, setDeclaration] = useState("")
  const fileRef = useRef<HTMLInputElement>(null)

  const addItem = useCallback(
    (src: string) => {
      if (!src) return
      setItems((prev) => [
        { id: Date.now(), src, declaration: declaration.trim() || "我正在显化这个梦想 ✦" },
        ...prev,
      ])
      setUrl("")
      setDeclaration("")
    },
    [declaration],
  )

  const onFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = () => addItem(reader.result as string)
      reader.readAsDataURL(file)
    },
    [addItem],
  )

  const removeItem = useCallback((id: number) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }, [])

  return (
    <div className="flex flex-col gap-5">
      {/* 添加区 */}
      <div className="flex flex-col gap-3">
        <textarea
          value={declaration}
          onChange={(e) => setDeclaration(e.target.value)}
          rows={2}
          placeholder="为你的梦想写下一句显化宣言..."
          className="w-full resize-none rounded-2xl bg-input px-4 py-3 text-sm leading-relaxed text-foreground outline-none ring-1 ring-border placeholder:text-muted-foreground focus:ring-primary/50"
        />
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-full bg-input px-4 ring-1 ring-border focus-within:ring-primary/50">
            <Link2 className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="粘贴图片链接"
              className="w-full bg-transparent py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => addItem(url.trim())}
              disabled={!url.trim()}
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
            >
              添加
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex items-center gap-1.5 rounded-full bg-secondary px-4 py-2.5 text-sm text-secondary-foreground transition hover:opacity-80"
            >
              <ImagePlus className="size-4" aria-hidden="true" />
              上传
            </button>
            <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="hidden" />
          </div>
        </div>
      </div>

      {/* 照片墙 */}
      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border px-6 py-12 text-center">
          <ImagePlus className="size-8 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-muted-foreground text-pretty">
            上传或粘贴你梦想的画面，让它们在这里熠熠生辉
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map((item) => (
            <figure
              key={item.id}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src || "/placeholder.svg"} alt={item.declaration} className="size-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                <Quote className="mb-1 size-3 text-starlight" aria-hidden="true" />
                <p className="text-xs leading-snug text-white text-pretty">{item.declaration}</p>
              </figcaption>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label="移除"
                className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition group-hover:opacity-100"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </figure>
          ))}
        </div>
      )}
    </div>
  )
}
