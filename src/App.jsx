import { useState } from 'react';
import { useStore } from './utils/store';
import { CardPreview } from './components/CardPreview';
import { EditorPane } from './components/EditorPane';
import { CardList } from './components/CardList';
import { exportCardToPNG } from './utils/export';
import { exportAllCardsToPNG, downloadDataUrl } from './utils/batchExport';
import { exportCardsToA4PDF } from './utils/pdfExport';

function App() {
  const cards = useStore(state => state.cards);
  const selectedId = useStore(state => state.selectedId);
  const selectCard = useStore(state => state.selectCard);
  const selectedCard = cards.find(c => c.id === selectedId);
  const [isBatchExporting, setIsBatchExporting] = useState(false);
  const [isPdfExporting, setIsPdfExporting] = useState(false);
  const [pdfProgress, setPdfProgress] = useState('');

  const handleDownload = async () => {
    if (!selectedCard) return;
    const fileName = `${selectedCard.bookName}-${selectedCard.verseRef.replace(':', '-')}.png`;
    
    // We export the currently rendered preview node
    const success = await exportCardToPNG('scripture-card', fileName.toLowerCase(), selectedCard.cardSize || 'standard');
    
    if (!success) {
      alert('导出失败 (Export failed). Please check the console.');
    }
  };

  const handleBatchExport = async () => {
    if (cards.length === 0) return;
    setIsBatchExporting(true);
    
    const originalSelectedId = selectedId;
    
    try {
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        // Switch to this card
        selectCard(card.id);
        
        // Wait for React to re-render
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Capture the currently rendered card
        const dataUrl = await exportAllCardsToPNG();
        
        if (dataUrl) {
          const fileName = `${card.bookName}-${card.verseRef.replace(':', '-')}.png`.toLowerCase();
          downloadDataUrl(dataUrl, fileName);
          // Small delay between downloads to avoid browser blocking
          await new Promise(resolve => setTimeout(resolve, 300));
        }
      }
    } catch (err) {
      console.error('Batch export error:', err);
      alert('批量导出时出错。');
    } finally {
      // Restore original selection
      selectCard(originalSelectedId);
      setIsBatchExporting(false);
    }
  };

  const handlePdfExport = async () => {
    if (cards.length === 0 || isPdfExporting) return;
    setIsPdfExporting(true);
    const originalSelectedId = selectedId;
    try {
      await exportCardsToA4PDF(
        cards,
        'scripture-card',
        selectCard,
        (cur, total) => setPdfProgress(`${cur}/${total}`)
      );
    } catch (err) {
      console.error('PDF export error:', err);
      alert('PDF 导出失败。');
    } finally {
      selectCard(originalSelectedId);
      setIsPdfExporting(false);
      setPdfProgress('');
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      {/* Sidebar / Editor */}
      <div className="w-[400px] flex-shrink-0 bg-white shadow-xl flex flex-col h-full z-10 relative">
        <EditorPane />
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 overflow-auto bg-gray-100 flex items-center justify-center p-8 relative">
        <div className="relative w-full h-full flex flex-col items-center justify-center gap-6">
          <CardPreview />
          
          {/* Action buttons floating in preview area */}
          <div className="flex gap-4">
            <button 
              onClick={handleDownload}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-full shadow-md transition-all flex items-center justify-center gap-2 transform active:scale-95"
            >
             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
             下载当前卡片
            </button>

            {cards.length > 1 && (
              <button 
                onClick={handleBatchExport}
                disabled={isBatchExporting}
                className={`font-medium py-3 px-8 rounded-full shadow-md transition-all flex items-center justify-center gap-2 transform active:scale-95 ${
                  isBatchExporting
                    ? 'bg-gray-400 text-white cursor-wait'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                {isBatchExporting ? `导出中...` : `下载全部 (${cards.length})`}
              </button>
            )}

            <button 
              onClick={handlePdfExport}
              disabled={isPdfExporting}
              className={`font-medium py-3 px-8 rounded-full shadow-md transition-all flex items-center justify-center gap-2 transform active:scale-95 ${
                isPdfExporting
                  ? 'bg-gray-400 text-white cursor-wait'
                  : 'bg-amber-600 hover:bg-amber-700 text-white'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
              {isPdfExporting ? `A4 PDF ${pdfProgress}...` : `导出 A4 PDF (${cards.length}张)`}
            </button>
          </div>
        </div>
      </div>
      
      {/* Card List Drawer / Panel */}
      <div className="w-[100px] hover:w-[280px] transition-all duration-300 flex-shrink-0 bg-white shadow-lg border-l border-gray-200 z-20 group">
         <CardList />
      </div>

    </div>
  )
}

export default App
