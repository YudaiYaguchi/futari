import { serve } from "@hono/node-server"
import app from "./app.ts"

const serverUrl = process.env.FUTARI_SERVICE_URL ?? "http://localhost:3100"
const port = Number(new URL(serverUrl).port || 3100)

serve(
  {
    fetch: app.fetch,
    port,
  },
  () => {
    console.log(`=========================================================`)
    console.log(`🚀 Server is running on ${serverUrl}`)
    console.log(`=========================================================`)
  }
)
