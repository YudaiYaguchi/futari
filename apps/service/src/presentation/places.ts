import { Hono } from "hono"
import { searchPlaces } from "@/application/search-places.ts"

export const placesRoutes = new Hono()

placesRoutes.get("/", (c) => {
  const query = c.req.query("q") ?? "No query provided"
  return c.text(searchPlaces(query))
})
