import { Starfield } from "@/components/starfield"
import { AppShell } from "@/components/app-shell"

export default function Page() {
  return (
    <div className="relative min-h-screen">
      <Starfield />
      <div className="relative z-10">
        <AppShell />
      </div>
    </div>
  )
}
