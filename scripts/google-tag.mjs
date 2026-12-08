export const GOOGLE_TAG_ID = "G-YF4LQ85VRE";
export const GOOGLE_TAG_LOADER_URL = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`;
export const GOOGLE_TAG_CONFIG_PATH = "assets/js/google-tag.js";
export const GOOGLE_TAG_PRODUCTION_HOSTS = Object.freeze(["ames.consulting", "www.ames.consulting"]);

export const GOOGLE_TAG_CSP_HOSTS = Object.freeze({
  "script-src": ["https://www.googletagmanager.com"],
  "img-src": ["https://*.google-analytics.com", "https://www.googletagmanager.com"],
  "connect-src": [
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://www.googletagmanager.com",
  ],
});

export function googleTagMarkup(base) {
  return `<script src="${base}${GOOGLE_TAG_CONFIG_PATH}"></script>`;
}

export function withGoogleTagCsp(policy) {
  const trailingSemicolon = /;\s*$/.test(policy);
  const directives = policy
    .split(";")
    .map((directive) => directive.trim())
    .filter(Boolean)
    .map((directive) => {
      const [name, ...sources] = directive.split(/\s+/);
      return { name, sources };
    });

  for (const [name, hosts] of Object.entries(GOOGLE_TAG_CSP_HOSTS)) {
    let directive = directives.find((entry) => entry.name === name);
    if (!directive) {
      directive = { name, sources: ["'self'"] };
      directives.push(directive);
    }
    for (const host of hosts) {
      if (!directive.sources.includes(host)) directive.sources.push(host);
    }
  }

  const joined = directives.map(({ name, sources }) => [name, ...sources].join(" ")).join("; ");
  return trailingSemicolon ? `${joined};` : joined;
}
