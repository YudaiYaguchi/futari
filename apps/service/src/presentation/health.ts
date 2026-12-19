import { Hono } from "hono"

export const healthRoutes = new Hono()

healthRoutes.get("/", (c) => {
  return c.text("Health check passed!")
})
