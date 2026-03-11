/**
 * Font Embed Utility for html-to-image export.
 *
 * Google Fonts loaded via <link crossorigin> are accessible via document.styleSheets,
 * but html-to-image may still fail to embed all Chinese font subsets reliably.
 *
 * This utility:
 * 1. Fetches the Google Fonts CSS directly (same URL as in index.html)
 * 2. Finds all url(...) references to .woff2 font files
 * 3. Downloads each font file and converts to base64 data URLs
 * 4. Returns a complete CSS string with base64-embedded @font-face rules
 * 5. Caches the result so subsequent exports are instant
 *
 * The returned CSS can be passed to html-to-image's `fontEmbedCSS` option
 * for guaranteed font embedding in exported PNGs.
 */

const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700;900&family=Noto+Serif+SC:wght@400;600;700;900&family=Playfair+Display:wght@700;900&family=DM+Serif+Display&family=ZCOOL+XiaoWei&family=Ma+Shan+Zheng&family=ZCOOL+KuaiLe&family=Long+Cang&family=Zhi+Mang+Xing&family=Liu+Jian+Mao+Cao&display=swap';

// Cache the result so we only do this once per session
let cachedFontCSS = null;
let fetchPromise = null;

/**
 * Convert an ArrayBuffer to a base64 string.
 */
function arrayBufferToBase64(buffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Fetch a single font file and return it as a base64 data URL.
 * Returns null on failure (non-critical — the font just won't be embedded).
 */
async function fetchFontAsDataUrl(url) {
  try {
    const resp = await fetch(url, { mode: 'cors' });
    if (!resp.ok) return null;
    const buffer = await resp.arrayBuffer();
    const mime = url.endsWith('.woff2')
      ? 'font/woff2'
      : url.endsWith('.woff')
        ? 'font/woff'
        : 'font/ttf';
    const base64 = arrayBufferToBase64(buffer);
    return `data:${mime};base64,${base64}`;
  } catch {
    return null;
  }
}

/**
 * Fetch the Google Fonts CSS, download all referenced font files,
 * convert them to base64 data URLs, and return a self-contained CSS string.
 *
 * Results are cached for the session lifetime.
 */
export async function getEmbeddedFontCSS() {
  // Return cached result if available
  if (cachedFontCSS) return cachedFontCSS;

  // Avoid duplicate fetches if called concurrently
  if (fetchPromise) return fetchPromise;

  fetchPromise = (async () => {
    try {
      // Fetch the CSS with a modern user-agent to get woff2 format
      const resp = await fetch(GOOGLE_FONTS_URL, {
        mode: 'cors',
        headers: {
          // Some browsers may not send the right UA for fetch; be explicit
          'Accept': 'text/css',
        },
      });

      if (!resp.ok) {
        console.warn('Failed to fetch Google Fonts CSS:', resp.status);
        return '';
      }

      let css = await resp.text();

      // Find all url(...) references in the CSS
      const urlPattern = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g;
      const urls = new Set();
      let match;
      while ((match = urlPattern.exec(css)) !== null) {
        urls.add(match[1]);
      }

      // Fetch all font files in parallel (with concurrency limit)
      const urlArray = Array.from(urls);
      const BATCH_SIZE = 10; // Fetch 10 at a time to avoid overwhelming the browser
      const urlToDataUrl = new Map();

      for (let i = 0; i < urlArray.length; i += BATCH_SIZE) {
        const batch = urlArray.slice(i, i + BATCH_SIZE);
        const results = await Promise.all(
          batch.map(async (url) => {
            const dataUrl = await fetchFontAsDataUrl(url);
            return [url, dataUrl];
          })
        );
        for (const [url, dataUrl] of results) {
          if (dataUrl) {
            urlToDataUrl.set(url, dataUrl);
          }
        }
      }

      // Replace all font URLs with base64 data URLs
      for (const [originalUrl, dataUrl] of urlToDataUrl) {
        css = css.split(`url(${originalUrl})`).join(`url(${dataUrl})`);
      }

      cachedFontCSS = css;
      console.log(`Font embed: converted ${urlToDataUrl.size}/${urlArray.length} font files to base64`);
      return css;
    } catch (err) {
      console.warn('Font embedding failed, export may use fallback fonts:', err);
      return '';
    } finally {
      fetchPromise = null;
    }
  })();

  return fetchPromise;
}
