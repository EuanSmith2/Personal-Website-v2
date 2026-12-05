import { generateCredentialsMarkdown } from "@/lib/markdown-mirror"

export const dynamic = "force-static"

export function GET() {
  return new Response(generateCredentialsMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  })
}
