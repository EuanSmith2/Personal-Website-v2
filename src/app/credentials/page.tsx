import type { Metadata } from "next"
import Link from "next/link"
import verifiedCredentials from "@/data/verified-credentials.json"

export const metadata: Metadata = {
  title: "Credentials — Euan Smith",
  description: "Euan Smith’s Stanford Online Cryptography I certificate, Credly badges, and TryHackMe achievements, with issuer verification links.",
  alternates: { canonical: "/credentials", types: { "text/markdown": "/credentials.md" } },
}

export default function CredentialsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
      <Link href="/" className="text-cyan-400 hover:underline">Euan Smith</Link>
      <h1 className="mb-4 mt-6 text-3xl font-bold">Credentials</h1>
      <a href="/credentials.md" className="text-cyan-400 hover:underline">Plain-text credential and profile records</a>
      <ul className="mt-8 divide-y divide-zinc-800">
        {verifiedCredentials.map((record) => (
          <li key={record.url} className="py-4">
            <h2 className="font-semibold">{record.name}</h2>
            <p className="mt-1 text-sm text-zinc-400">
              {record.recognizedBy.name} · {record.credentialCategory} · <time dateTime={record.dateCreated}>{record.dateCreated}</time>
              {record.expires && <> · Expires <time dateTime={record.expires}>{record.expires}</time></>}
            </p>
            <a href={record.url} className="mt-1 inline-block text-sm text-cyan-400 hover:underline" aria-label={`Verify ${record.name}`}>
              Verify credential
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
