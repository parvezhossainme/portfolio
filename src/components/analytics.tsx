import Script from 'next/script';

/**
 * Privacy-friendly analytics — no-ops unless a domain is configured.
 * Set PLAUSIBLE_DOMAIN (or NEXT_PUBLIC_PLAUSIBLE_DOMAIN) to enable.
 */
export function Analytics() {
  const domain =
    process.env.PLAUSIBLE_DOMAIN || process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  if (!domain) return null;

  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  );
}
