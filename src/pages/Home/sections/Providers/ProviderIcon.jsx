export default function ProviderIcon({ name }) {
  if (name === "hubspot") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="5.8" r="2" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="5.8" cy="16.4" r="2" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="18.2" cy="16.4" r="2" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="12" cy="12.6" r="1.5" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M12 7.8v3.2M7.6 15.2l2.8-1.7M16.4 15.2l-2.8-1.7"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "openai") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9.6 8.1c.7-1.2 2.2-1.7 3.5-1.1l.4.2c.4-1.2 1.6-2 2.9-1.8 1.5.2 2.5 1.6 2.3 3.1v.3c1.2.5 1.9 1.8 1.6 3.1-.2 1.1-1.1 1.9-2.1 2.2.4 1.2 0 2.6-1.1 3.3-1.1.7-2.6.5-3.5-.5-.4 1.1-1.6 1.8-2.8 1.6-1.5-.2-2.5-1.6-2.3-3.1v-.2c-1.2-.5-1.9-1.8-1.6-3.1.3-1.1 1.2-1.9 2.3-2.1-.3-1.2.2-2.5 1.4-3.1z"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "meta") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3.8 13.2c0-2.8 1.9-4.6 4.1-4.6 1.8 0 2.9 1.1 4.8 4.2 1.9-3.1 3-4.2 4.8-4.2 2.2 0 4.1 1.8 4.1 4.6 0 2.3-1.5 4.3-3.6 4.3-1.4 0-2.5-.9-3.9-2.7L12 12.1l-1.3 1.7c-1.4 1.8-2.5 2.7-3.9 2.7-2.1 0-3.6-2-3.6-4.3z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (name === "gemini") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8.8 4l1.15 3.7L13.6 8.8l-3.65 1.1L8.8 13.6 7.65 9.9 4 8.8l3.65-1.1L8.8 4z" />
        <path d="M16.4 10.4l.85 2.7 2.7.85-2.7.85-.85 2.7-.85-2.7-2.7-.85 2.7-.85.85-2.7z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 7.1l4.5 8.1H7.5L12 7.1z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
