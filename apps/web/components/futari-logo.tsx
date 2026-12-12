import { cn } from "@workspace/ui/lib/utils"

type FutariLogoProps = {
  className?: string
  /** true のとき、円が左右から寄ってくる登場アニメーションを再生する */
  animated?: boolean
}

export function FutariLogo({ className, animated = true }: FutariLogoProps) {
  return (
    <svg
      viewBox="0 0 96 64"
      fill="none"
      strokeWidth="5"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke="#F07A6A"
        className={cn(animated && "motion-safe:animate-logo-left")}
      />
      <circle
        cx="64"
        cy="32"
        r="26"
        stroke="#5B9BE6"
        className={cn(animated && "motion-safe:animate-logo-right")}
      />
    </svg>
  )
}
