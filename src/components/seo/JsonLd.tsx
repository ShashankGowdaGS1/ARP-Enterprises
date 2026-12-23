interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Safely serializes structured data into a JSON-LD script tag,
 * escaping "<" to avoid premature script-tag termination.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
