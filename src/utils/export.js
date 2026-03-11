import * as htmlToImage from 'html-to-image';
import { getEmbeddedFontCSS } from './fontEmbed';

/**
 * 300 DPI export dimensions for each card size preset.
 * Preview sizes are smaller (defined in CardPreview.jsx CARD_SIZES).
 */
const EXPORT_SIZES = {
  standard: { w: 827, h: 1299 },   // 7cm × 11cm
  square:   { w: 1063, h: 1063 },  // 9cm × 9cm
  phone:    { w: 827, h: 1465 },   // 7cm × 12.4cm
  wide:     { w: 1299, h: 827 },   // 11cm × 7cm
};

const PREVIEW_SIZES = {
  standard: { w: 280, h: 440 },
  square:   { w: 340, h: 340 },
  phone:    { w: 280, h: 496 },
  wide:     { w: 440, h: 280 },
};

/**
 * Calculate the pixelRatio needed to export at 300 DPI for a given card size.
 */
export function getExportPixelRatio(cardSize = 'standard') {
  const exp = EXPORT_SIZES[cardSize] || EXPORT_SIZES.standard;
  const pre = PREVIEW_SIZES[cardSize] || PREVIEW_SIZES.standard;
  return exp.w / pre.w;
}

/**
 * Exports a specific DOM node as a hi-res PNG image (300 DPI).
 * @param {string} elementId - The ID of the DOM node (e.g., 'scripture-card')
 * @param {string} fileName - The desired name for the downloaded file
 * @param {string} cardSize - The card size preset for calculating export ratio
 */
export async function exportCardToPNG(elementId, fileName, cardSize = 'standard') {
  const node = document.getElementById(elementId);
  
  if (!node) {
    console.error(`Element with id ${elementId} not found.`);
    return false;
  }

  try {
    const scale = getExportPixelRatio(cardSize);

    // Wait for all fonts to be loaded
    await document.fonts.ready;

    // Get pre-embedded font CSS for reliable font rendering
    const fontEmbedCSS = await getEmbeddedFontCSS();

    const dataUrl = await htmlToImage.toPng(node, {
      quality: 1.0,
      pixelRatio: scale,
      fontEmbedCSS: fontEmbedCSS || undefined,
      skipFonts: !!fontEmbedCSS, // Skip auto-detection only if we have our own CSS
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
      }
    });

    const link = document.createElement('a');
    link.download = fileName;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    return true;
  } catch (err) {
    console.error('Error exporting card to PNG:', err);
    return false;
  }
}

/**
 * Render a DOM node to a data URL PNG at 300 DPI (for PDF embedding).
 */
export async function renderCardToDataUrl(elementId, cardSize = 'standard') {
  const node = document.getElementById(elementId);
  if (!node) return null;

  const scale = getExportPixelRatio(cardSize);

  // Wait for all fonts to be loaded
  await document.fonts.ready;

  // Get pre-embedded font CSS for reliable font rendering
  const fontEmbedCSS = await getEmbeddedFontCSS();

  return htmlToImage.toPng(node, {
    quality: 1.0,
    pixelRatio: scale,
    fontEmbedCSS: fontEmbedCSS || undefined,
    skipFonts: !!fontEmbedCSS,
    style: {
      transform: 'scale(1)',
      transformOrigin: 'top left',
    }
  });
}

export { EXPORT_SIZES };

