/**
 * Slightly iOS — Auto-Updating jsDelivr Loader
 * Resolves the latest commit SHA on GitHub (YOUR_GITHUB_USER/slightly-ios@main) so every app
 * receives consistent, cache-busted updates automatically, with graceful fallback to @main.
 */
const DEFAULT_REPO = "YOUR_GITHUB_USER/slightly-ios";
const DEFAULT_BRANCH = "main";
const CACHE_KEY_PREFIX = 'slightly-ios:sha:';

export async function resolveLatestRef(repo = DEFAULT_REPO, branch = DEFAULT_BRANCH, cacheTtlMs = 60_000) {
  const cacheKey = `${CACHE_KEY_PREFIX}${repo}@${branch}`;
  try {
    if (typeof sessionStorage !== 'undefined') {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.sha && Date.now() - parsed.ts < cacheTtlMs) {
          return parsed.sha;
        }
      }
    }
  } catch {}

  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/commits/${branch}`, {
      headers: { Accept: 'application/vnd.github.sha' },
      cache: 'no-store',
    });
    if (res.ok) {
      const sha = (await res.text()).trim();
      if (/^[0-9a-f]{7,40}$/i.test(sha)) {
        try {
          if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem(cacheKey, JSON.stringify({ sha, ts: Date.now() }));
          }
        } catch {}
        return sha;
      }
    }
  } catch {}

  return branch;
}

export async function loadSlightlyIOS(options = {}) {
  const {
    repo = DEFAULT_REPO,
    branch = DEFAULT_BRANCH,
    mode = 'standalone',
    injectCss = true,
    cacheTtlMs = 60_000,
  } = options;

  const ref = await resolveLatestRef(repo, branch, cacheTtlMs);
  const baseUrl = `https://cdn.jsdelivr.net/gh/${repo}@${ref}/lib`;

  if (injectCss && typeof document !== 'undefined') {
    const cssHref = `${baseUrl}/slightly-ios.css`;
    let link = document.querySelector('link[data-slightly-ios-css="true"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.setAttribute('data-slightly-ios-css', 'true');
      document.head.appendChild(link);
    }
    if (link.href !== cssHref) link.href = cssHref;
  }

  const entryFile = mode === 'cdn' ? 'slightly-ios.cdn.js' : 'slightly-ios.standalone.js';
  const mod = await import(/* @vite-ignore */ `${baseUrl}/${entryFile}`);
  return { ...mod, ref, baseUrl };
}
