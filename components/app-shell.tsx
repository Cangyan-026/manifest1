"use client"

import { useState } from "react"
import { SidebarNav, type ModuleKey } from "@/components/sidebar-nav"
import { ManifestationView } from "@/components/manifestation/manifestation-view"
import { ReleaseView } from "@/components/release/release-view"
import { GratitudeJournal } from "@/components/gratitude-journal"

export function AppShell() {
  const [active, setActive] = useState<ModuleKey>("manifestation")

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-5 md:flex-row md:gap-6 md:py-6">
      <SidebarNav active={active} onChange={setActive} />

      <main className="min-w-0 flex-1 pb-10">
        {active === "manifestation" && <ManifestationView />}
        {active === "release" && <ReleaseView />}
        {active === "gratitude" && <GratitudeJournal />}
      </main>
    </div>
  )
}
