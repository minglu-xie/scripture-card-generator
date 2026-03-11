import { useStore } from '../utils/store';
import { Palette, LayoutTemplate, Image as ImageIcon, Type, BookOpen } from 'lucide-react';
import { presets } from '../utils/presets';
import { VISUAL_TEMPLATES } from '../utils/visualTemplates';
import { useState } from 'react';

const COLORS = [
  // 原有色系
  { id: 'blush', name: '胭红', hex: '#f8d7da' },
  { id: 'sky', name: '天蓝', hex: '#d1ecf1' },
  { id: 'mint', name: '薄荷', hex: '#d4edda' },
  { id: 'peach', name: '蜜桃', hex: '#fce4d6' },
  { id: 'lavender', name: '薰衣草', hex: '#e2d5f1' },
  { id: 'cloud', name: '云朵', hex: '#f8f9fa' },
  // 莫兰迪色系
  { id: 'slate', name: '灰蓝', hex: '#A7B8C8' },
  { id: 'sage', name: '豆沙绿', hex: '#B2C2B1' },
  { id: 'dusty', name: '脏粉', hex: '#DDA7A5' },
  { id: 'mauvelav', name: '香芋紫', hex: '#D1B3C4' },
  { id: 'cream', name: '奶油黄', hex: '#E2D9C8' },
  { id: 'coral', name: '珊瑚粉', hex: '#E8A0A0' },
  { id: 'teal', name: '暗青', hex: '#9DBFBF' },
  { id: 'peri', name: '淡蓝灰', hex: '#B0B8D0' }
];

const BOOK_STYLES = [
  { id: 'bold', name: '粗体' },
  { id: 'outline', name: '描边空心' },
  { id: 'watermark', name: '水印背景' }
];

const BG_TYPES = [
  { id: 'solid', name: '纯色' },
  { id: 'soft', name: '柔和渐变' },
  { id: 'diagonal', name: '对角分割' },
  { id: 'tricolor', name: '三色渐变' },
];

const ICONS = [
  { id: 'none', name: '无' },
  { id: 'cross', name: '十字架' },
  { id: 'book', name: '书本' },
  { id: 'path', name: '道路' },
  { id: 'sparkles', name: '星芒' },
  { id: 'dove', name: '鸽子' },
  { id: 'olive', name: '橄榄枝' },
  { id: 'scroll', name: '书卷' },
  { id: 'wave', name: '波浪' },
  { id: 'pray', name: '祈祷' },
  { id: 'archDoor', name: '拱形门' },
  { id: 'lamp', name: '台灯' },
  { id: 'swirl', name: '漩涡花纹' },
  { id: 'vine', name: '藤蔓' },
  { id: 'floral', name: '花朵' },
  { id: 'cloud', name: '祥云' },
  { id: 'wheat', name: '麦穗' },
  { id: 'mountain', name: '山峦' },
  { id: 'crown', name: '冠冕' },
  { id: 'fish', name: '鱼 (ΙΧΘΥΣ)' },
  { id: 'flame', name: '火焰' },
  { id: 'shield', name: '盾牌' },
  { id: 'anchor', name: '灵魂的锚' },
  { id: 'chalice', name: '圣餐杯' },
  { id: 'bread', name: '生命之粮' },
  { id: 'staff', name: '牧羊杖' },
  { id: 'nativityStar', name: '伯利恒之星' },
  { id: 'tree', name: '生命树' },
  { id: 'alphaOmega', name: '初与终' },
  { id: 'rainbow', name: '彩虹之约' },
  { id: 'heartCross', name: '十字架与爱' },
  { id: 'wings', name: '庇护之翼' },
  { id: 'sword', name: '圣灵宝剑' },
  { id: 'lion', name: '犹大狮子' },
];

const REF_POSITIONS = [
  { id: 'below-header', name: '经文下方' },
  { id: 'top-right', name: '右上角' },
  { id: 'bottom', name: '卡片底部' },
];

const ENG_POSITIONS = [
  { id: 'bottom', name: '底部' },
  { id: 'top', name: '顶部' },
];

const ICON_POSITIONS = [
  { id: 'top-left', label: '↖' },
  { id: 'top-center', label: '↑' },
  { id: 'top-right', label: '↗' },
  { id: 'center-left', label: '←' },
  { id: 'center', label: '◎' },
  { id: 'center-right', label: '→' },
  { id: 'bottom-left', label: '↙' },
  { id: 'bottom-center', label: '↓' },
  { id: 'bottom-right', label: '↘' },
];

const BOOK_FONTS = [
  { id: 'noto-serif', name: 'Noto Serif (默认)' },
  { id: 'playfair', name: 'Playfair Display' },
  { id: 'dm-serif', name: 'DM Serif Display' },
];

const BOOK_DECORS = [
  { id: 'none', name: '无' },
  { id: 'underline', name: '下划线' },
  { id: 'bracket', name: '中括号' },
  { id: 'box', name: '边框' },
];

const CARD_CORNERS = [
  { id: 'sharp', name: '直角' },
  { id: 'subtle', name: '微圆' },
  { id: 'rounded', name: '大圆' },
];

const CN_FONTS = [
  { id: 'noto-sans', name: '黑体 (默认)' },
  { id: 'notoserif', name: '宋体 (经典)' },
  { id: 'xiaowei', name: '楷体/仿宋' },
  { id: 'mashan', name: '行楷' },
  { id: 'longcang', name: '行书' },
  { id: 'liujian', name: '草书' },
  { id: 'kuaile', name: '活泼体' },
];

const CARD_SIZE_OPTIONS = [
  { id: 'standard', name: '标准' },
  { id: 'square', name: '方形' },
  { id: 'phone', name: '手机壁纸' },
  { id: 'wide', name: '宽屏' },
];

export function EditorPane() {
  const selectedId = useStore(state => state.selectedId);
  const card = useStore(state => state.cards.find(c => c.id === selectedId));
  const updateSelectedCard = useStore(state => state.updateSelectedCard);
  const [customHex, setCustomHex] = useState('');
  const [hexError, setHexError] = useState('');

  if (!card) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-gray-400 text-center">
        请在右侧侧边栏选择一张卡片或添加新卡片。
      </div>
    );
  }

  const handlePresetSelect = (e) => {
    const idx = parseInt(e.target.value, 10);
    if (isNaN(idx) || idx < 0) return;
    const preset = presets[idx];
    updateSelectedCard({
      bookName: preset.bookName,
      verseRef: preset.verseRef,
      mainText: preset.mainText,
      contextText: preset.contextText,
      englishText: preset.englishText,
    });
  };

  const handleCustomHexApply = () => {
    const hex = customHex.trim();
    // Validate hex color: #RGB, #RRGGBB, or without #
    const cleaned = hex.startsWith('#') ? hex : `#${hex}`;
    if (/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(cleaned)) {
      setHexError('');
      updateSelectedCard({ palette: 'custom', customColor: cleaned, highlightColor: cleaned });
    } else {
      setHexError('无效的颜色值，请输入如 #A7B8C8 格式');
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto">
      <div className="p-6 border-b border-gray-100 bg-white sticky top-0 z-10">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <LayoutTemplate size={24} className="text-indigo-600" />
          卡片设计器
        </h2>
        <p className="text-sm text-gray-500 mt-1">定制您的经文卡片</p>
      </div>

      <div className="p-6 space-y-8">
        
        {/* Section: Preset Templates */}
        <section className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <BookOpen size={16} />
            预设经文
          </h3>
          <select
            onChange={handlePresetSelect}
            defaultValue="-1"
            className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm bg-white"
          >
            <option value="-1" disabled>选择预设经文模板...</option>
            {presets.map((preset, idx) => (
              <option key={idx} value={idx}>
                {preset.bookName} {preset.verseRef} — {preset.mainText.replace(/\*\*/g, '').slice(0, 20)}...
              </option>
            ))}
          </select>
        </section>

        <hr className="border-gray-100" />

        {/* Section: Text Content */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <Type size={16} />
            内容
          </h3>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">书卷名 (大写字母)</label>
              <input
                type="text"
                value={card.bookName}
                onChange={(e) => updateSelectedCard({ bookName: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="JOHN"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">章节</label>
              <input
                type="text"
                value={card.verseRef}
                onChange={(e) => updateSelectedCard({ verseRef: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="3:16"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                主要经文 (中文)
                <span className="block text-gray-400 text-[10px] font-normal leading-tight mt-0.5">
                  用 ***三星号*** 包裹超大字，**双星号** 包裹大字。<br/>
                  用 &lt;outline&gt;文字&lt;/outline&gt; 空心描边。用 &lt;mark&gt; 添加高亮。<br/>
                  用 &lt;icon:heart&gt; 插入行间小图标 (heart/cross/dove/star/leaf)。<br/>
                  例: ***我与他，***我站在门外叩门，**他与我一同坐席。**
                </span>
              </label>
              <textarea
                value={card.mainText}
                onChange={(e) => updateSelectedCard({ mainText: e.target.value })}
                rows={5}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all font-sans text-sm"
              />
              
              {/* Line-by-line scale controls */}
              <div className="mt-3 bg-gray-50/80 p-2.5 rounded-md border border-gray-100">
                <label className="block text-[10px] font-bold text-gray-500 mb-2.5 uppercase tracking-widest">
                  逐行字号微调 (Drag to Scale)
                </label>
                <div className="space-y-2.5">
                  {(card.mainText || '').split('\n').map((line, i) => {
                    const scale = (card.lineScales && card.lineScales[i]) ? card.lineScales[i] : 100;
                    return (
                      <div key={i} className="flex items-center gap-2">
                        <span className="text-[10px] text-gray-500 w-12 truncate font-medium" title={line}>
                          {line.replace(/[*<]/g, '').replace(/outline>/g, '').trim() || '[空行]'}
                        </span>
                        <input
                          type="range"
                          min="40"
                          max="250"
                          step="5"
                          value={scale}
                          onChange={(e) => {
                            const newScales = { ...(card.lineScales || {}) };
                            newScales[i] = parseInt(e.target.value, 10);
                            updateSelectedCard({ lineScales: newScales });
                          }}
                          className="flex-1 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="text-[10px] text-gray-400 w-7 text-right font-mono">{scale}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">出处/副句</label>
              <input
                type="text"
                value={card.contextText}
                onChange={(e) => updateSelectedCard({ contextText: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="约翰福音 3:16"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">英文翻译</label>
              <textarea
                value={card.englishText}
                onChange={(e) => updateSelectedCard({ englishText: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
              />
            </div>
          </div>
        </section>

        <hr className="border-gray-100" />

        {/* Section: Styling */}
        <section className="space-y-5">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <Palette size={16} />
            外观
          </h3>

          {/* Visual Layout Templates */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">视觉排版模板</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {VISUAL_TEMPLATES.map(t => (
                <button
                  key={t.id}
                  onClick={() => updateSelectedCard(t.settings)}
                  className="px-2 py-2 text-xs font-medium rounded-md border border-gray-200 bg-white text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all text-center shadow-sm"
                >
                  {t.name}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-gray-400 mt-1">一键应用组合样式，不会改变您的内容</p>
          </div>
          
          <hr className="border-gray-50 border-dashed" />
          
          {/* Palettes */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">主色调</label>
            <div className="grid grid-cols-3 gap-2">
              {COLORS.map(color => (
                <button
                  key={color.id}
                  onClick={() => updateSelectedCard({ palette: color.id, highlightColor: color.hex })}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md border text-xs justify-start transition-all ${
                    card.palette === color.id 
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm' 
                      : 'border-gray-200 hover:border-gray-300 bg-white text-gray-600'
                  }`}
                >
                  <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: color.hex }}></div>
                  {color.name}
                </button>
              ))}
            </div>

            {/* Custom Hex Color Input */}
            <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <label className="block text-xs font-medium text-gray-700 mb-2">自定义颜色 (Hex)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customHex}
                  onChange={(e) => {
                    setCustomHex(e.target.value);
                    setHexError('');
                  }}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleCustomHexApply(); }}
                  placeholder="#A7B8C8"
                  className={`flex-1 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                    hexError ? 'border-red-300 bg-red-50' : 'border-gray-200'
                  }`}
                />
                {customHex && (
                  <div
                    className="w-9 h-9 rounded-md border border-gray-300 flex-shrink-0"
                    style={{ backgroundColor: customHex.startsWith('#') ? customHex : `#${customHex}` }}
                  ></div>
                )}
                <button
                  onClick={handleCustomHexApply}
                  className="px-4 py-2 bg-indigo-600 text-white text-xs font-medium rounded-md hover:bg-indigo-700 transition-colors flex-shrink-0"
                >
                  应用
                </button>
              </div>
              {hexError && <p className="text-red-500 text-[10px] mt-1">{hexError}</p>}
              {card.palette === 'custom' && card.customColor && (
                <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: card.customColor }}></div>
                  当前自定义色: {card.customColor}
                </div>
              )}
            </div>
            
            <label className="flex text-xs font-medium text-gray-500 mt-4 mb-2 items-center justify-between">
              <span>自定义高亮颜色 (Mark)</span>
              <input 
                type="color" 
                value={card.highlightColor}
                onChange={(e) => updateSelectedCard({ highlightColor: e.target.value })}
                className="w-6 h-6 rounded cursor-pointer border-0 p-0"
              />
            </label>
          </div>

          {/* Background Type */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">背景样式</label>
            <div className="flex bg-gray-100 p-1 rounded-md">
              {BG_TYPES.map(type => (
                <button
                  key={type.id}
                  onClick={() => updateSelectedCard({ bgType: type.id })}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-sm transition-all ${
                    card.bgType === type.id 
                      ? 'bg-white text-gray-800 shadow-sm' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {type.name}
                </button>
              ))}
            </div>
          </div>

          {/* Tricolor 3-Color Picker — only visible when tricolor is selected */}
          {card.bgType === 'tricolor' && (
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
              {/* Toggle: use custom tricolor vs preset palette */}
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  自定义三色渐变
                </span>
                <div className="relative flex items-center">
                  <input
                    type="checkbox"
                    checked={card.useCustomTricolor || false}
                    onChange={(e) => {
                      const updates = { useCustomTricolor: e.target.checked };
                      // Auto-populate missing color fields for old cards
                      if (e.target.checked) {
                        if (!card.tricolorTop) updates.tricolorTop = '#E8A0A0';
                        if (!card.tricolorMid) updates.tricolorMid = '#E2D9C8';
                        if (!card.tricolorBottom) updates.tricolorBottom = '#B2C2B1';
                      }
                      updateSelectedCard(updates);
                    }}
                    className="sr-only"
                  />
                  <div className={`w-10 h-6 rounded-full transition-colors ${card.useCustomTricolor ? 'bg-indigo-500' : 'bg-gray-200'}`}></div>
                  <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${card.useCustomTricolor ? 'translate-x-4' : 'translate-x-0'}`}></div>
                </div>
              </label>
              {/* Preview gradient bar */}
              <div
                className={`h-8 rounded-md border border-gray-200 shadow-inner transition-opacity ${card.useCustomTricolor ? 'opacity-100' : 'opacity-40'}`}
                style={{ background: `linear-gradient(180deg, ${card.tricolorTop || '#E8A0A0'} 0%, ${card.tricolorMid || '#E2D9C8'} 50%, ${card.tricolorBottom || '#B2C2B1'} 100%)` }}
              ></div>
              <div className={`grid grid-cols-3 gap-2 transition-opacity ${card.useCustomTricolor ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] text-gray-500 font-medium">顶部</span>
                  <input
                    type="color"
                    value={card.tricolorTop || '#E8A0A0'}
                    onChange={(e) => updateSelectedCard({ tricolorTop: e.target.value })}
                    className="w-8 h-8 rounded cursor-pointer border border-gray-300 p-0"
                  />
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] text-gray-500 font-medium">中间</span>
                  <input
                    type="color"
                    value={card.tricolorMid || '#E2D9C8'}
                    onChange={(e) => updateSelectedCard({ tricolorMid: e.target.value })}
                    className="w-8 h-8 rounded cursor-pointer border border-gray-300 p-0"
                  />
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] text-gray-500 font-medium">底部</span>
                  <input
                    type="color"
                    value={card.tricolorBottom || '#B2C2B1'}
                    onChange={(e) => updateSelectedCard({ tricolorBottom: e.target.value })}
                    className="w-8 h-8 rounded cursor-pointer border border-gray-300 p-0"
                  />
                </div>
              </div>
              <p className="text-[10px] text-gray-400 leading-tight">
                {card.useCustomTricolor ? '✅ 自定义渐变已启用，覆盖预设色板。' : '关闭时使用预设色板的渐变配色。'}
              </p>
            </div>
          )}

          {/* Icon Selection */}
          <div>
            <label className="flex text-xs font-medium text-gray-700 mb-2 items-center gap-1">
              <ImageIcon size={14} /> 水印图标
            </label>
            <select
              value={card.iconSvg}
              onChange={(e) => updateSelectedCard({ iconSvg: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm bg-white"
            >
              {ICONS.map(icon => (
                <option key={icon.id} value={icon.id}>{icon.name}</option>
              ))}
            </select>
          </div>

          {/* Book Name Style */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">书卷名样式</label>
            <div className="flex bg-gray-100 p-1 rounded-md">
              {BOOK_STYLES.map(style => (
                <button
                  key={style.id}
                  onClick={() => updateSelectedCard({ bookNameStyle: style.id })}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-sm transition-all ${
                    (card.bookNameStyle || 'bold') === style.id
                      ? 'bg-white text-gray-800 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {style.name}
                </button>
              ))}
            </div>
          </div>

          {/* Book Name Font */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">书卷名字体</label>
            <div className="flex bg-gray-100 p-1 rounded-md">
              {BOOK_FONTS.map(font => (
                <button
                  key={font.id}
                  onClick={() => updateSelectedCard({ bookNameFont: font.id })}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-sm transition-all ${
                    (card.bookNameFont || 'noto-serif') === font.id
                      ? 'bg-white text-gray-800 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {font.name}
                </button>
              ))}
            </div>
          </div>

          {/* Book Name Decoration */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">书卷名装饰</label>
            <div className="flex bg-gray-100 p-1 rounded-md">
              {BOOK_DECORS.map(decor => (
                <button
                  key={decor.id}
                  onClick={() => updateSelectedCard({ bookNameDecor: decor.id })}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-sm transition-all ${
                    (card.bookNameDecor || 'none') === decor.id
                      ? 'bg-white text-gray-800 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {decor.name}
                </button>
              ))}
            </div>
          </div>

          {/* Book Name Spacing */}
          <div>
            <label className="flex items-center justify-between text-xs font-medium text-gray-700 mb-2">
              <span>书卷名间距</span>
              <span className="text-[10px] text-gray-400 font-mono">{card.bookNameSpacing || 0}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="50"
              step="1"
              value={card.bookNameSpacing || 0}
              onChange={(e) => updateSelectedCard({ bookNameSpacing: parseInt(e.target.value, 10) })}
              className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Card Corner Style */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">卡片边角</label>
            <div className="flex bg-gray-100 p-1 rounded-md">
              {CARD_CORNERS.map(c => (
                <button
                  key={c.id}
                  onClick={() => updateSelectedCard({ cardCorner: c.id })}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-sm transition-all ${
                    (card.cardCorner || 'subtle') === c.id
                      ? 'bg-white text-gray-800 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Card Size Preset */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">卡片尺寸 (打印)</label>
            <div className="flex bg-gray-100 p-1 rounded-md">
              {CARD_SIZE_OPTIONS.map(s => (
                <button
                  key={s.id}
                  onClick={() => updateSelectedCard({ cardSize: s.id })}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-sm transition-all ${
                    (card.cardSize || 'standard') === s.id
                      ? 'bg-white text-gray-800 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-gray-400 mt-1">标准=7×11cm · 方形=9×9cm · 手机=7×12.4cm · 宽屏=11×7cm</p>
          </div>

          {/* Layout Spacing — title/body region controls */}
          <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">
              📐 布局间距
            </label>
            {/* Title Size */}
            <div>
              <label className="flex items-center justify-between text-xs font-medium text-gray-700 mb-1">
                <span>标题大小</span>
                <span className="text-[10px] text-gray-400 font-mono">{card.titleScale ?? 100}%</span>
              </label>
              <input
                type="range"
                min="50"
                max="150"
                step="5"
                value={card.titleScale ?? 100}
                onChange={(e) => updateSelectedCard({ titleScale: parseInt(e.target.value, 10) })}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            {/* Card Padding */}
            <div>
              <label className="flex items-center justify-between text-xs font-medium text-gray-700 mb-1">
                <span>内边距</span>
                <span className="text-[10px] text-gray-400 font-mono">{card.cardPadding ?? 100}%</span>
              </label>
              <input
                type="range"
                min="50"
                max="150"
                step="5"
                value={card.cardPadding ?? 100}
                onChange={(e) => updateSelectedCard({ cardPadding: parseInt(e.target.value, 10) })}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            {/* Title–Body Gap */}
            <div>
              <label className="flex items-center justify-between text-xs font-medium text-gray-700 mb-1">
                <span>标题间距</span>
                <span className="text-[10px] text-gray-400 font-mono">{card.titleBodyGap ?? 100}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="200"
                step="10"
                value={card.titleBodyGap ?? 100}
                onChange={(e) => updateSelectedCard({ titleBodyGap: parseInt(e.target.value, 10) })}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* Gradient Angle — only for soft/tricolor */}
          {(card.bgType === 'soft' || card.bgType === 'tricolor') && (
            <div>
              <label className="flex items-center justify-between text-xs font-medium text-gray-700 mb-2">
                <span>渐变角度</span>
                <span className="text-[10px] text-gray-400 font-mono">{card.gradientAngle ?? 180}°</span>
              </label>
              <input
                type="range"
                min="0"
                max="360"
                step="5"
                value={card.gradientAngle ?? 180}
                onChange={(e) => updateSelectedCard({ gradientAngle: parseInt(e.target.value, 10) })}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          )}

          {/* Text Shadow Toggle */}
          <div>
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={card.textShadow !== false}
                  onChange={(e) => updateSelectedCard({ textShadow: e.target.checked })}
                  className="sr-only"
                />
                <div className={`w-10 h-6 rounded-full transition-colors ${card.textShadow !== false ? 'bg-indigo-500' : 'bg-gray-200'}`}></div>
                <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${card.textShadow !== false ? 'translate-x-4' : 'translate-x-0'}`}></div>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">文字阴影</span>
            </label>
          </div>

          {/* Gradient Keywords Toggle */}
          <div>
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={card.gradientKeywords || false}
                  onChange={(e) => updateSelectedCard({ gradientKeywords: e.target.checked })}
                  className="sr-only"
                />
                <div className={`w-10 h-6 rounded-full transition-colors ${card.gradientKeywords ? 'bg-indigo-500' : 'bg-gray-200'}`}></div>
                <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${card.gradientKeywords ? 'translate-x-4' : 'translate-x-0'}`}></div>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">渐变色文字</span>
            </label>
          </div>

          {/* Chinese Font Selector */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">中文经文字体</label>
            <div className="grid grid-cols-2 gap-1.5">
              {CN_FONTS.map(f => (
                <button
                  key={f.id}
                  onClick={() => updateSelectedCard({ chineseFont: f.id })}
                  className={`py-1.5 text-xs font-medium rounded-md transition-all border ${
                    (card.chineseFont || 'noto-sans') === f.id
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                      : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          {/* Ref (Context) Position */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">出处位置</label>
            <div className="flex bg-gray-100 p-1 rounded-md">
              {REF_POSITIONS.map(pos => (
                <button
                  key={pos.id}
                  onClick={() => updateSelectedCard({ refPosition: pos.id })}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-sm transition-all ${
                    (card.refPosition || 'below-header') === pos.id
                      ? 'bg-white text-gray-800 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {pos.name}
                </button>
              ))}
            </div>
          </div>

          {/* English Position */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">英文位置</label>
            <div className="flex bg-gray-100 p-1 rounded-md">
              {ENG_POSITIONS.map(pos => (
                <button
                  key={pos.id}
                  onClick={() => updateSelectedCard({ englishPosition: pos.id })}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-sm transition-all ${
                    (card.englishPosition || 'bottom') === pos.id
                      ? 'bg-white text-gray-800 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {pos.name}
                </button>
              ))}
            </div>
          </div>

          {/* Icon Position Grid */}
          {card.iconSvg !== 'none' && (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2">水印位置</label>
              <div className="grid grid-cols-3 gap-1 w-24 mx-auto">
                {ICON_POSITIONS.map(pos => (
                  <button
                    key={pos.id}
                    onClick={() => updateSelectedCard({ iconPosition: pos.id })}
                    className={`w-8 h-8 rounded text-sm flex items-center justify-center transition-all ${
                      (card.iconPosition || 'center') === pos.id
                        ? 'bg-indigo-500 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                    }`}
                  >
                    {pos.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Toggles */}
          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={card.showHolePunch}
                  onChange={(e) => updateSelectedCard({ showHolePunch: e.target.checked })}
                  className="sr-only"
                />
                <div className={`w-10 h-6 rounded-full transition-colors ${card.showHolePunch ? 'bg-indigo-500' : 'bg-gray-200'}`}></div>
                <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${card.showHolePunch ? 'translate-x-4' : 'translate-x-0'}`}></div>
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">显示装饰挂孔</span>
            </label>
          </div>

        </section>
        
        <div className="h-6"></div> {/* Spacer */}
      </div>
    </div>
  );
}
