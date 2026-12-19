import { cn } from "@workspace/ui/lib/utils"

import { FutariLogo } from "@/components/futari-logo"

export function FutariLoader({ className }: { className?: string }) {
  return (
    <div role="status" aria-label="読み込み中" className="inline-flex">
      <FutariLogo
        animated={false}
        className={cn(
          "w-12 origin-center motion-safe:animate-logo-pulse",
          className
        )}
      />
    </div>
  )
}
