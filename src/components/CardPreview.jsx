import { useStore } from "../utils/store";
import { svgIcons } from "../assets/svg";
import { useRef } from "react";

/**
 * Inline icon SVGs — small decorations for embedding in scripture text.
 * Usage: <icon:heart>, <icon:cross>, <icon:dove>, <icon:star>, <icon:leaf>
 */
const INLINE_ICONS = {
  heart: `<svg class="inline-icon" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M10 18s-1-.5-4.5-3.5C2 11.5 1 9 1.5 6.5 2 4 4 2.5 6 3c1.2.3 2.5 1.2 4 3 1.5-1.8 2.8-2.7 4-3 2-.5 4 1 4.5 3.5S18 11.5 14.5 14.5C11 17 10 18 10 18z"/></svg>`,
  cross: `<svg class="inline-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" xmlns="http://www.w3.org/2000/svg"><path d="M10 2v16M4 7h12"/></svg>`,
  dove: `<svg class="inline-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg"><path d="M3 14c2-4 6-6 10-5 1-3 4-5 6-5-1 2-1 4 0 6-3 1-6 4-7 7-3-1-6 0-9 2"/><circle cx="15" cy="7" r="1" fill="currentColor"/></svg>`,
  star: `<svg class="inline-icon" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M10 1l2.5 5.5H18l-4.5 3.5 1.5 6L10 13l-5 3 1.5-6L2 6.5h5.5z"/></svg>`,
  leaf: `<svg class="inline-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg"><path d="M5 18C5 18 3 12 6 8s8-5 12-6c-1 4-3 9-6 12s-7 4-7 4z"/><path d="M5 18c2-3 5-6 8-8"/></svg>`,
};

/**
 * Card size presets — preview (screen) dimensions.
 * Export uses higher pixelRatio to achieve 300 DPI.
 */
const CARD_SIZES = {
  standard: { w: 280, h: 440 },
  square:   { w: 340, h: 340 },
  phone:    { w: 280, h: 496 },
  wide:     { w: 440, h: 280 },
};

/**
 * 解析经文文本 — 三级字号 + 空心描边 + 行间小图标:
 * - ***text*** → <span class="hero-keyword">text</span> (超大粗体 ~3.2rem)
 * - **text** → <span class="keyword">text</span> (大粗体 ~2rem)
 * - <outline>text</outline> → <span class="outline-text">text</span> (空心描边)
 * - <mark>text</mark> → 保留高亮标记
 * - <icon:name> → inline SVG icon (heart, cross, dove, star, leaf)
 * - 其余 → <span class="connector">text</span> (小字 ~0.88rem)
 */
function parseScriptureText(text) {
  if (!text) return "";

  // Step 1: Split on ***hero*** and **keyword** patterns
  // Must match *** before ** to avoid ambiguity
  const parts = text.split(/(\*{3}[^*]+\*{3}|\*{2}[^*]+\*{2})/g);

  let html = parts
    .map((part) => {
      if (part.startsWith("***") && part.endsWith("***")) {
        const inner = part.slice(3, -3);
        return `<span class="hero-keyword">${inner}</span>`;
      } else if (part.startsWith("**") && part.endsWith("**")) {
        const inner = part.slice(2, -2);
        return `<span class="keyword">${inner}</span>`;
      } else if (part.trim() === "") {
        return "";
      } else {
        return `<span class="connector">${part}</span>`;
      }
    })
    .join("");

  // Step 2: Process <outline>text</outline> tags within any span
  html = html.replace(
    /<outline>(.+?)<\/outline>/g,
    '<span class="outline-text">$1</span>',
  );

  // Step 3: Replace <icon:name> with inline SVG icons
  html = html.replace(/<icon:(\w+)>/g, (_, name) => {
    return INLINE_ICONS[name] || '';
  });

  return html;
}

export function CardPreview() {
  const selectedId = useStore((state) => state.selectedId);
  const card = useStore((state) =>
    state.cards.find((c) => c.id === selectedId),
  );
  const cardRef = useRef(null);

  if (!card) return null;

  const IconComponent = svgIcons[card.iconSvg] || svgIcons.none;
  const bookStyle = card.bookNameStyle || "bold";
  const bookFont = card.bookNameFont || "noto-serif";
  const bookFontClass =
    bookFont === "playfair"
      ? "font-book-playfair"
      : bookFont === "dm-serif"
        ? "font-book-dm"
        : "font-book";
  const refPos = card.refPosition || "below-header";
  const engPos = card.englishPosition || "bottom";
  const iconPos = card.iconPosition || "center";
  // Phase 1 derived values
  const corner = card.cardCorner || 'subtle';
  const cornerClass = corner === 'sharp' ? 'rounded-none' : corner === 'rounded' ? 'rounded-xl' : 'rounded-sm';
  const bookDecor = card.bookNameDecor || 'none';
  const bookDecorClass = bookDecor === 'underline' ? 'book-underline' : bookDecor === 'bracket' ? 'book-bracket' : bookDecor === 'box' ? 'book-box' : '';
  const bookSpacing = (card.bookNameSpacing || 0) / 100;
  const gAngle = card.gradientAngle ?? 180;
  const hasShadow = card.textShadow !== false;
  const cnFontClass = `font-cn-${card.chineseFont || 'noto'}`;
  const hasGradient = card.gradientKeywords || false;
  const size = CARD_SIZES[card.cardSize] || CARD_SIZES.standard;
  // Layout spacing controls
  const titleScale = (card.titleScale ?? 100) / 100;
  const padScale = (card.cardPadding ?? 100) / 100;
  const gapScale = (card.titleBodyGap ?? 100) / 100;
  // Gradient end color: lighten the highlight color for a nice gradient
  const gradientEnd = (() => {
    const hex = card.highlightColor || '#B2C2B1';
    if (hex.length !== 7) return '#B2C2B1';
    const r = Math.min(255, parseInt(hex.slice(1, 3), 16) + 40);
    const g = Math.min(255, parseInt(hex.slice(3, 5), 16) + 40);
    const b = Math.min(255, parseInt(hex.slice(5, 7), 16) + 40);
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  })();

  // Handle custom color vs preset palette
  const isCustomColor = card.palette === 'custom' && card.customColor;
  // For tricolor mode, only use custom picks when user explicitly enables them
  const useTricolorPicker = card.bgType === 'tricolor' && card.useCustomTricolor;
  const bgClass = (isCustomColor || useTricolorPicker) ? '' : `bg-${card.bgType}-${card.palette}`;
  
  let customBgStyle = {};
  if (useTricolorPicker) {
    // User-defined 3-color gradient — use fallback defaults for old cards missing these fields
    const t = card.tricolorTop || '#E8A0A0';
    const m = card.tricolorMid || '#E2D9C8';
    const b = card.tricolorBottom || '#B2C2B1';
    customBgStyle = { background: `linear-gradient(${gAngle}deg, ${t} 0%, ${m} 50%, ${b} 100%)` };
  } else if (isCustomColor) {
    const c = card.customColor;
    // Darken hex by ~10% for gradient endpoint
    const darken = (hex) => {
      const r = Math.max(0, parseInt(hex.slice(1, 3), 16) - 25);
      const g = Math.max(0, parseInt(hex.slice(3, 5), 16) - 25);
      const b = Math.max(0, parseInt(hex.slice(5, 7), 16) - 25);
      return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    };
    const c2 = c.length === 7 ? darken(c) : c;
    // Lighten hex by ~10% for tricolor top
    const lighten = (hex) => {
      const r = Math.min(255, parseInt(hex.slice(1, 3), 16) + 20);
      const g = Math.min(255, parseInt(hex.slice(3, 5), 16) + 20);
      const b = Math.min(255, parseInt(hex.slice(5, 7), 16) + 20);
      return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
    };
    if (card.bgType === 'diagonal') {
      customBgStyle = { background: `linear-gradient(${gAngle}deg, ${c} 50%, ${c2} 50%)` };
    } else if (card.bgType === 'soft') {
      customBgStyle = { background: `linear-gradient(${gAngle}deg, ${c} 0%, ${c2} 100%)` };
    } else if (card.bgType === 'tricolor') {
      const cLight = c.length === 7 ? lighten(c) : c;
      customBgStyle = { background: `linear-gradient(${gAngle}deg, ${cLight} 0%, ${c} 50%, ${c2} 100%)` };
    } else {
      customBgStyle = { backgroundColor: c };
    }
  }
  // For preset palettes: override CSS gradient angle when user changes from default
  if (!isCustomColor && !useTricolorPicker && gAngle !== 180 && (card.bgType === 'soft' || card.bgType === 'tricolor')) {
    // Read the computed gradient from CSS and re-apply with new angle — use CSS variable approach
    customBgStyle = { '--gradient-angle': `${gAngle}deg` };
  }

  // Auto-scale: reduce font sizes for longer scriptures to prevent overflow
  const plainText = (card.mainText || "")
    .replace(/\*\*/g, "")
    .replace(/<[^>]*>/g, "");
  const len = plainText.length;
  // Wider cards can hold more text, so increase thresholds
  const areaFactor = (size.w * size.h) / (280 * 440);
  const t1 = Math.round(80 * areaFactor);
  const t2 = Math.round(50 * areaFactor);
  let heroSize, keywordSize, connectorSize;
  if (len > t1) {
    heroSize = "2.6rem";
    keywordSize = "1.5rem";
    connectorSize = "0.72rem";
  } else if (len > t2) {
    heroSize = "3.2rem";
    keywordSize = "1.9rem";
    connectorSize = "0.8rem";
  } else {
    heroSize = "3.8rem";
    keywordSize = "2.2rem";
    connectorSize = "0.85rem";
  }

  return (
    <div className="flex flex-col items-center gap-8">
      {/* The Printable Card Node */}
      <div
        id="scripture-card"
        ref={cardRef}
        className={`relative shadow-2xl overflow-hidden ${cornerClass} select-none ${bgClass} transition-colors duration-500`}
        style={{
          width: `${size.w}px`,
          height: `${size.h}px`,
          "--highlight-bg": card.highlightColor,
          "--gradient-end": gradientEnd,
          "--hero-size": heroSize,
          "--keyword-size": keywordSize,
          "--connector-size": connectorSize,
          ...customBgStyle,
        }}
      >
        {/* SVG Watermark — position-aware */}
        {card.iconSvg !== "none" && (
          <div
            className={`absolute z-0 pointer-events-none opacity-[0.12] transition-opacity duration-500 ${
              iconPos === "top-left"
                ? "top-4 left-4 w-28 h-28"
                : iconPos === "top-right"
                  ? "top-4 right-4 w-28 h-28"
                  : iconPos === "center-left"
                    ? "top-1/2 left-4 -translate-y-1/2 w-28 h-28"
                    : iconPos === "center-right"
                      ? "top-1/2 right-4 -translate-y-1/2 w-28 h-28"
                      : iconPos === "bottom-left"
                        ? "bottom-4 left-4 w-28 h-28"
                        : iconPos === "bottom-right"
                          ? "bottom-4 right-4 w-28 h-28"
                          : iconPos === "top-center"
                            ? "top-4 left-1/2 -translate-x-1/2 w-28 h-28"
                            : iconPos === "bottom-center"
                              ? "bottom-4 left-1/2 -translate-x-1/2 w-28 h-28"
                              : "inset-0"
            }`}
          >
            <IconComponent
              className={`text-white ${
                iconPos === "center"
                  ? "w-full h-full object-cover scale-150 rotate-[-15deg] translate-x-12 translate-y-24"
                  : "w-full h-full"
              }`}
            />
          </div>
        )}

        {/* Optional Hole Punch Overlay */}
        {card.showHolePunch && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/20 rounded-full shadow-inner border border-black/5 z-20 backdrop-blur-sm"></div>
        )}

        {/* Book Name Watermark Background (when style = watermark) */}
        {bookStyle === "watermark" && (
          <div className="book-watermark font-book uppercase text-charcoal">
            {card.bookName}
          </div>
        )}

        {/* Card Content Container */}
        <div className="relative z-10 h-full flex flex-col justify-between" style={{ padding: `${3 * padScale}rem ${2 * padScale}rem ${2 * padScale}rem` }}>
          {/* Header: Book Name & Ref */}
          <div>
            {refPos === "top-right" ? (
              /* Book name left + context text right — like Sample 2/3 */
              <div className="flex items-start justify-between gap-2">
                <h1
                  className={`${bookFontClass} ${bookDecorClass} font-black leading-none uppercase mb-2 ${
                    bookStyle === "outline" ? "book-outline" : "text-charcoal"
                  }`}
                  style={{
                    fontSize: `${1.875 * titleScale}rem`,
                    textShadow:
                      bookStyle === "bold"
                        ? "0 1px 2px rgba(255,255,255,0.3)"
                        : "none",
                    letterSpacing: bookSpacing ? `${bookSpacing}em` : (bookStyle === "bold" ? "-0.04em" : undefined),
                  }}
                >
                  {card.bookName}
                </h1>
                {card.contextText && (
                  <div className="text-right flex-shrink-0">
                    <p className="font-sub text-xs font-bold text-charcoal-light leading-tight">
                      {card.contextText}
                    </p>
                    <p className="font-sub text-[10px] text-charcoal-light tracking-widest font-bold">
                      {card.verseRef}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* Default: book name + ref badge below */
              <>
                <h1
                  className={`${bookFontClass} ${bookDecorClass} font-black leading-none uppercase mb-2 ${
                    bookStyle === "outline" ? "book-outline" : "text-charcoal"
                  }`}
                  style={{
                    fontSize: `${1.875 * titleScale}rem`,
                    textShadow:
                      bookStyle === "bold"
                        ? "0 1px 2px rgba(255,255,255,0.3)"
                        : "none",
                    letterSpacing: bookSpacing ? `${bookSpacing}em` : (bookStyle === "bold" ? "-0.04em" : undefined),
                  }}
                >
                  {card.bookName}
                </h1>
                <p className="font-sub text-[10px] text-charcoal-light tracking-widest font-bold bg-white/30 inline-block px-1.5 py-0.5 rounded-sm">
                  {card.verseRef}
                </p>
              </>
            )}

            {/* English at top position — like Sample 3 */}
            {engPos === "top" && card.englishText && (
              <p className="font-eng text-[10px] font-medium text-charcoal-light leading-[1.4] italic opacity-80 mt-3">
                "{card.englishText}"
              </p>
            )}
          </div>

          {/* Body: Scripture Text */}
          <div className="flex-1 flex flex-col justify-center" style={{ marginTop: `${1 * gapScale}rem` }}>
            <div className={`scripture-text relative z-10 leading-snug flex flex-col ${cnFontClass} ${hasShadow ? 'has-shadow' : ''} ${hasGradient ? 'gradient-keywords' : ''}`}>
              {(card.mainText || "").split("\n").map((line, i) => {
                const scale =
                  card.lineScales && card.lineScales[i]
                    ? card.lineScales[i] / 100
                    : 1;
                const isEmpty = !line.trim();
                return (
                  <div
                    key={i}
                    style={{
                      "--line-scale": scale,
                      ...(isEmpty ? { minHeight: `${scale * 1.2}em` } : {}),
                    }}
                    dangerouslySetInnerHTML={{
                      __html: parseScriptureText(line) || "&nbsp;",
                    }}
                  />
                );
              })}
            </div>

            {/* Sub Chinese Context — shown here only for below-header mode */}
            {refPos === "below-header" && card.contextText && (
              <p className="font-sub text-xs font-semibold text-charcoal-light leading-relaxed border-l-2 border-gray-900/20 pl-3 py-1 mt-5">
                {card.contextText}
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="mt-6">
            {/* Context at bottom position */}
            {refPos === "bottom" && card.contextText && (
              <p className="font-sub text-xs font-semibold text-charcoal-light leading-relaxed border-l-2 border-gray-900/20 pl-3 py-1 mb-2">
                {card.contextText}
              </p>
            )}
            {/* English at bottom (default) */}
            {engPos === "bottom" && card.englishText && (
              <p className="font-eng text-[11px] font-medium text-charcoal-light leading-[1.5] italic opacity-90 drop-shadow-sm">
                "{card.englishText}"
              </p>
            )}
          </div>
        </div>

        {/* Subtle inner noise texture overlay for a paper feel */}
        <div
          className="absolute inset-0 z-20 pointer-events-none opacity-[0.03] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>
    </div>
  );
}
