const localHostnames = new Set(['localhost', '127.0.0.1', '::1', '0.0.0.0']);

export function normalizeHostname(hostname?: string | null) {
  return (hostname ?? '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .split('/')[0]
    .split(':')[0];
}

export function isLocalHostname(hostname?: string | null) {
  return localHostnames.has(normalizeHostname(hostname));
}

export function matchesHostname(hostname?: string | null, configuredHostname?: string | null) {
  const host = normalizeHostname(hostname);
  const configured = normalizeHostname(configuredHostname);

  if (!host || !configured) return false;

  return host === configured || host === `www.${configured}` || host.endsWith(`.${configured}`);
}
