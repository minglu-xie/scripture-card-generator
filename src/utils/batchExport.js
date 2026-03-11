import * as htmlToImage from 'html-to-image';
import { getEmbeddedFontCSS } from './fontEmbed';

/**
 * Batch export: renders each card into a temporary off-screen container,
 * captures it as PNG, and triggers sequential downloads.
 *
 * @param {Array} cards - All card objects from the store
 * @param {Function} renderCardToNode - Function that returns a React root + container for a given card
 */
export async function exportAllCardsToPNG() {
  // We rely on the main CardPreview rendering.
  // The approach: switch selected card, wait for render, export, repeat.
  // This is handled in App.jsx by the caller.
  // This file provides the single-card export helper used in the loop.

  const node = document.getElementById('scripture-card');
  if (!node) {
    console.error('scripture-card node not found');
    return false;
  }

  try {
    const scale = 3;

    // Wait for all fonts to be loaded
    await document.fonts.ready;

    // Get pre-embedded font CSS for reliable font rendering
    const fontEmbedCSS = await getEmbeddedFontCSS();

    const dataUrl = await htmlToImage.toPng(node, {
      quality: 1.0,
      pixelRatio: scale,
      fontEmbedCSS: fontEmbedCSS || undefined,
      skipFonts: !!fontEmbedCSS,
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
      },
    });
    return dataUrl;
  } catch (err) {
    console.error('Error exporting card:', err);
    return null;
  }
}

/**
 * Trigger a download from a data URL.
 */
export function downloadDataUrl(dataUrl, fileName) {
  const link = document.createElement('a');
  link.download = fileName;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
