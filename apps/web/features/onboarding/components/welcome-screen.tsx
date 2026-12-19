import Link from "next/link"
import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { ROUTES } from "@/lib/routes"

import { FutariLogo } from "@/components/futari-logo"

export function WelcomeScreen() {
  return (
    <main className="mx-auto flex min-h-svh flex-col bg-gradient-to-b from-[#152030] to-[#0A111A] px-6 pb-8 text-white">
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <FutariLogo className="w-24" />
        <h1 className="text-3xl font-bold">Futari</h1>
        <p className="text-sm leading-relaxed text-white/50">
          ふたりの行きたい場所を、
          <br />
          ひとつの地図に。
        </p>
      </div>

      <div className="flex flex-col items-center gap-4">
        <Link
          href={ROUTES.map}
          className={cn(
            buttonVariants(),
            "h-12 w-full rounded-2xl bg-white text-base font-semibold text-black hover:bg-white/90 md:w-64"
          )}
        >
          はじめる
        </Link>
        <p className="text-xs text-white/50">
          招待コードを持っている方は
          <Link href="/invite" className="underline">
            こちら
          </Link>
        </p>
      </div>
    </main>
  )
}
