"use client"

import { Sparkles, ImageIcon, AudioLines, BookHeart } from "lucide-react"
import { PanelCard } from "@/components/panel-card"
import { AffirmationGenerator } from "@/components/manifestation/affirmation-generator"
import { VisionBoard } from "@/components/manifestation/vision-board"
import { EnergyPlayer } from "@/components/manifestation/energy-player"
import { IdealSelfJournal } from "@/components/manifestation/ideal-self-journal"
import { ModuleHeader } from "@/components/module-header"

export function ManifestationView() {
  return (
    <div className="flex flex-col gap-6">
      <ModuleHeader
        title="显化空间"
        en="Manifestation"
        desc="对齐你的频率，让渴望的一切自然流向你。"
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <PanelCard
          icon={Sparkles}
          title="每日肯定语生成器"
          subtitle="链接宇宙，接收今日的力量"
        >
          <AffirmationGenerator />
        </PanelCard>

        <PanelCard icon={AudioLines} title="自制 Sub 能量场" subtitle="让显化文字融入潜意识音频">
          <EnergyPlayer />
        </PanelCard>

        <PanelCard
          icon={BookHeart}
          title="理想自我画像 · 显化日记"
          subtitle="以“理想版本的你”书写当下"
        >
          <IdealSelfJournal />
        </PanelCard>

        <PanelCard
          icon={ImageIcon}
          title="视觉化愿景板"
          subtitle="把梦想的画面挂上心灵的照片墙"
        >
          <VisionBoard />
        </PanelCard>
      </div>
    </div>
  )
}
