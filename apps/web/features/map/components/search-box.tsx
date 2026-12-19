"use client"

import { useState } from "react"

export default function SearchBox() {
  const [query, setQuery] = useState("")

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        // ここで検索処理を呼ぶ（例: query を使って地図を検索）
      }}
      className="absolute inset-x-4 top-4 z-10 md:inset-x-auto md:top-6 md:left-6 md:w-96"
    >
      <input
        type="search"
        name="q"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="場所を検索"
        className="h-12 w-full rounded-2xl bg-white px-4 text-base text-black shadow-lg outline-none placeholder:text-black/50 focus:ring-2 focus:ring-blue-500"
      />
    </form>
  )
}
