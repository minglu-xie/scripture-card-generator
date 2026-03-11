/**
 * Visual Layout Templates (Phase 3B)
 * These templates apply a combination of styling properties instantly
 * without overwriting the user's content (text/verses).
 */
export const VISUAL_TEMPLATES = [
  {
    id: 'classic',
    name: '经典颂读', // Classic, Formal
    settings: {
      palette: 'cloud',
      bgType: 'solid',
      chineseFont: 'notoserif',
      bookNameDecor: 'underline',
      cardCorner: 'sharp',
      iconSvg: 'none',
      textShadow: false,
      gradientKeywords: false,
    }
  },
  {
    id: 'modern',
    name: '现代极简', // Modern, Clean
    settings: {
      palette: 'slate',
      bgType: 'diagonal',
      chineseFont: 'noto-sans',
      bookNameDecor: 'box',
      cardCorner: 'subtle',
      iconSvg: 'cross',
      textShadow: true,
      gradientKeywords: false,
    }
  },
  {
    id: 'elegant',
    name: '文艺清新', // Elegant, Soft
    settings: {
      palette: 'sage',
      bgType: 'soft',
      chineseFont: 'xiaowei',
      bookNameDecor: 'bracket',
      cardCorner: 'rounded',
      iconSvg: 'vine',
      textShadow: true,
      gradientKeywords: false,
    }
  },
  {
    id: 'calligraphy',
    name: '泼墨行书', // Calligraphy, Expressive
    settings: {
      palette: 'cloud',
      bgType: 'solid',
      chineseFont: 'longcang',
      bookNameDecor: 'none',
      cardCorner: 'subtle',
      iconSvg: 'swirl',
      textShadow: true,
      gradientKeywords: true,
    }
  },
  {
    id: 'playful',
    name: '活泼渐变', // Playful, Bright
    settings: {
      palette: 'dusty',
      bgType: 'tricolor',
      chineseFont: 'kuaile',
      bookNameDecor: 'none',
      cardCorner: 'rounded',
      iconSvg: 'sparkles',
      textShadow: false,
      gradientKeywords: true,
    }
  }
];
