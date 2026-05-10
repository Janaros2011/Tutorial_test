export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "monospace" }}>
      <h1>Static Page (SSG)</h1>
      <p>Built at: <strong>{new Date().toISOString()}</strong></p>
      <p style={{ color: "gray", marginTop: "0.5rem" }}>
        This timestamp was set at <em>build time</em>.
        Refresh the page — it will not change.
      </p>
      <a href="/dynamic" style={{ display: "block", marginTop: "1.5rem" }}>
        → Go to Dynamic Page
      </a>
    </main>
  )
}
