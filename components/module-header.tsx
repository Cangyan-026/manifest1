interface ModuleHeaderProps {
  title: string
  en: string
  desc: string
}

export function ModuleHeader({ title, en, desc }: ModuleHeaderProps) {
  return (
    <header className="flex flex-col gap-1.5">
      <p className="text-[11px] tracking-[0.3em] text-muted-foreground">{en.toUpperCase()}</p>
      <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl text-balance">{title}</h2>
      <p className="max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty">{desc}</p>
    </header>
  )
}
