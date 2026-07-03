import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const dynamic = "force-static"

export async function GET() {
  const filePath = join(process.cwd(), "pages", "network_security_check_doc.html")
  const html = await readFile(filePath, "utf8")

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
    },
  })
}
