import { jsPDF } from 'jspdf';
import { renderCardToDataUrl, EXPORT_SIZES } from './export';

/**
 * Physical card dimensions in cm for each preset.
 */
const CARD_CM = {
  standard: { w: 7, h: 11 },
  square:   { w: 9, h: 9 },
  phone:    { w: 7, h: 12.4 },
  wide:     { w: 11, h: 7 },
};

// A4 dimensions in cm
const A4_W = 21;
const A4_H = 29.7;
const MARGIN = 0.5; // 5mm outer margin
const GAP = 0.3;    // 3mm gap between cards (for crop marks)

/**
 * Export all cards to a single A4 PDF arranged in a grid for printing.
 * Adds crop marks (corner L-guides) around each card for easy cutting.
 *
 * @param {Array} cards - Array of card objects from the store
 * @param {string} elementId - The ID of the card DOM node to render
 * @param {Function} selectCard - Store function to switch selected card
 * @param {Function} onProgress - Optional callback(current, total) for UI progress
 */
export async function exportCardsToA4PDF(cards, elementId, selectCard, onProgress) {
  if (!cards || cards.length === 0) return false;

  // Use the first card's size to determine grid layout
  const cardSize = cards[0].cardSize || 'standard';
  const cm = CARD_CM[cardSize] || CARD_CM.standard;

  // Calculate grid: how many cols/rows fit on A4
  const usableW = A4_W - 2 * MARGIN;
  const usableH = A4_H - 2 * MARGIN;
  const cols = Math.floor((usableW + GAP) / (cm.w + GAP));
  const rows = Math.floor((usableH + GAP) / (cm.h + GAP));
  const perPage = cols * rows;

  // Center the grid on the page
  const gridW = cols * cm.w + (cols - 1) * GAP;
  const gridH = rows * cm.h + (rows - 1) * GAP;
  const offsetX = (A4_W - gridW) / 2;
  const offsetY = (A4_H - gridH) / 2;

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'cm', format: 'a4' });
  const markLen = 0.3; // crop mark length in cm

  let pageCards = 0;

  for (let i = 0; i < cards.length; i++) {
    if (onProgress) onProgress(i + 1, cards.length);

    // Switch to this card and wait for render
    selectCard(cards[i].id);
    await new Promise(r => setTimeout(r, 400));

    // Render card to image
    const dataUrl = await renderCardToDataUrl(elementId, cards[i].cardSize || cardSize);
    if (!dataUrl) continue;

    // Start new page if needed
    if (pageCards >= perPage) {
      pdf.addPage();
      pageCards = 0;
    }

    const col = pageCards % cols;
    const row = Math.floor(pageCards / cols);
    const x = offsetX + col * (cm.w + GAP);
    const y = offsetY + row * (cm.h + GAP);

    // Add the card image
    pdf.addImage(dataUrl, 'PNG', x, y, cm.w, cm.h);

    // Draw crop marks (corner L-guides)
    pdf.setDrawColor(150);
    pdf.setLineWidth(0.02);

    // Top-left
    pdf.line(x - GAP / 2, y, x - GAP / 2 + markLen, y);
    pdf.line(x, y - GAP / 2, x, y - GAP / 2 + markLen);
    // Top-right
    pdf.line(x + cm.w + GAP / 2, y, x + cm.w + GAP / 2 - markLen, y);
    pdf.line(x + cm.w, y - GAP / 2, x + cm.w, y - GAP / 2 + markLen);
    // Bottom-left
    pdf.line(x - GAP / 2, y + cm.h, x - GAP / 2 + markLen, y + cm.h);
    pdf.line(x, y + cm.h + GAP / 2, x, y + cm.h + GAP / 2 - markLen);
    // Bottom-right
    pdf.line(x + cm.w + GAP / 2, y + cm.h, x + cm.w + GAP / 2 - markLen, y + cm.h);
    pdf.line(x + cm.w, y + cm.h + GAP / 2, x + cm.w, y + cm.h + GAP / 2 - markLen);

    pageCards++;
  }

  pdf.save('scripture-cards-a4.pdf');
  return true;
}
