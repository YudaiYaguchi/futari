import { Hono } from "hono"
import { healthRoutes } from "@/presentation/health.ts"
import { placesRoutes } from "@/presentation/places.ts"

const app = new Hono()

app.use(async (c, next) => {
  const start = Date.now()
  await next()
  const end = Date.now()
  console.log(
    `${c.req.method} ${c.req.url} ${c.req.path} Request took ${end - start} ms`
  )
})

app.route("/health", healthRoutes)
app.route("/places", placesRoutes)

export default app
