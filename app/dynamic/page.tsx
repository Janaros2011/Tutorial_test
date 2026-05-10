export const dynamic = "force-dynamic"

export default function DynamicPage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "monospace" }}>
      <h1>Dynamic Page (SSR)</h1>
      <p>Rendered at: <strong>{new Date().toISOString()}</strong></p>
      <p style={{ color: "gray", marginTop: "0.5rem" }}>
        This timestamp is generated <em>on every request</em>.
        Refresh the page — it will change each time.
      </p>
      <a href="/" style={{ display: "block", marginTop: "1.5rem" }}>
        ← Back to Static Page
      </a>
    </main>
  )
}
