import { NextResponse } from "next/server"

// Old CV URL, kept so existing links and indexed copies still resolve.
export function GET(request: Request) {
  return NextResponse.redirect(new URL("/euan-smith-cv.pdf", request.url), 308)
}
