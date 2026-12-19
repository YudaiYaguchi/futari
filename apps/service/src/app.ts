import { Hono } from "hono"
import { logger } from "hono/logger"
import { etag } from "hono/etag"

const app = new Hono()

app.use(async (c, next) => {
  const start = Date.now()
  await next()
  const end = Date.now()
  console.log(
    `${c.req.method} ${c.req.url} ${c.req.path} Request took ${end - start} ms`
  )
})

app.get("/", (c) => {
  return c.text("Hello Hono!")
})

export default app
