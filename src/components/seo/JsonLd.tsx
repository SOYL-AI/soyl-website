// Renders a JSON-LD structured-data block. Server-safe; no client JS.
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Structured data is trusted, static content we control.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
