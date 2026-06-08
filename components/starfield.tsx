"use client"

import { useEffect, useState } from "react"

interface Star {
  id: number
  left: number
  top: number
  size: number
  delay: number
  duration: number
}

// 生成随机背景星星，营造星空氛围（仅在客户端挂载后生成，避免水合不匹配）
export function Starfield() {
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    setStars(
      Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 5,
        duration: Math.random() * 3 + 2,
      })),
    )
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-starlight"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
            boxShadow: "0 0 6px var(--starlight)",
          }}
        />
      ))}
    </div>
  )
}
