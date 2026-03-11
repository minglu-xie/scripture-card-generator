import { useStore } from '../utils/store';
import { Plus, Trash2, FileText, Copy } from 'lucide-react';

export function CardList() {
  const cards = useStore(state => state.cards);
  const selectedId = useStore(state => state.selectedId);
  const addCard = useStore(state => state.addCard);
  const removeCard = useStore(state => state.removeCard);
  const selectCard = useStore(state => state.selectCard);
  const cloneCard = useStore(state => state.cloneCard);

  return (
    <div className="flex flex-col h-full bg-gray-50 border-r border-gray-200 w-full">
      <div className="p-4 border-b border-gray-200 bg-white flex items-center justify-between sticky top-0">
        <span className="font-semibold text-gray-700 hidden group-hover:block transition-opacity whitespace-nowrap overflow-hidden">
          我的卡片 ({cards.length})
        </span>
        <button
          onClick={addCard}
          className="p-1.5 bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100 transition-colors mx-auto group-hover:mx-0"
          title="新增卡片"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`
              flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all border
              ${selectedId === card.id 
                ? 'bg-white border-indigo-200 shadow-sm ring-1 ring-indigo-500/20' 
                : 'bg-transparent border-transparent hover:bg-gray-100'}
            `}
            onClick={() => selectCard(card.id)}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <div className={`
                flex items-center justify-center w-8 h-8 rounded-md flex-shrink-0 text-xs font-bold
                ${selectedId === card.id ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-200 text-gray-500'}
              `}>
                {index + 1}
              </div>
              <div className="hidden group-hover:block overflow-hidden">
                <p className="text-sm font-medium text-gray-800 truncate w-32">
                  {card.bookName} {card.verseRef}
                </p>
                <p className="text-xs text-gray-400 truncate w-32">
                  {card.mainText.replace(/<[^>]*>?/gm, '').replace(/\*\*/g, '')}
                </p>
              </div>
            </div>

            <div className="hidden group-hover:flex items-center gap-1">
              {/* Clone Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  cloneCard(card.id);
                }}
                className="p-1.5 rounded-md text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                title="复制卡片"
              >
                <Copy size={16} />
              </button>

              {/* Delete Button */}
              {cards.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeCard(card.id);
                  }}
                  className="p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="删除卡片"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
        
        {cards.length === 0 && (
          <div className="flex-col items-center justify-center h-40 text-gray-400 gap-2 hidden group-hover:flex">
            <FileText size={32} className="opacity-50" />
            <p className="text-sm">暂无卡片</p>
          </div>
        )}
      </div>
    </div>
  );
}
