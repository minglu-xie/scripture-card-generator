import { create } from "zustand";
import { persist } from "zustand/middleware";


const defaultCard = {
  id: crypto.randomUUID(),
  bookName: "JOHN",
  verseRef: "3:16",
  mainText:
    "**神爱世人，**甚至将他的独生子赐给他们，叫一切信他的，不至灭亡，**反得永生。**",
  contextText: "约翰福音 3:16",
  englishText:
    "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  palette: "sage",
  bgType: "diagonal",
  iconSvg: "none",
  highlightColor: "#B2C2B1",
  showHolePunch: true,
  bookNameStyle: "bold",
  bookNameFont: "noto-serif",
  refPosition: "below-header",
  englishPosition: "bottom",
  iconPosition: "center",
  lineScales: {},
  useCustomTricolor: false,
  tricolorTop: "#E8A0A0",
  tricolorMid: "#E2D9C8",
  tricolorBottom: "#B2C2B1",
  // Phase 1: Visual enhancements
  bookNameDecor: "none",
  bookNameSpacing: 0,
  cardCorner: "subtle",
  gradientAngle: 180,
  textShadow: true,
  chineseFont: "noto-sans",
  // Phase 3: Advanced features
  cardSize: "standard",
  gradientKeywords: false,
  // Layout spacing
  titleScale: 100,       // % — book name size (50–150)
  cardPadding: 100,      // % — overall padding (50–150)
  titleBodyGap: 100,     // % — gap between header & body (50–200)
};

export const useStore = create(
  persist(
    (set) => ({
      cards: [defaultCard],
      selectedId: defaultCard.id,

      addCard: () => {
        const newCard = { ...defaultCard, id: crypto.randomUUID() };
        set((state) => ({
          cards: [...state.cards, newCard],
          selectedId: newCard.id,
        }));
      },

      removeCard: (id) =>
        set((state) => {
          const newCards = state.cards.filter((c) => c.id !== id);
          // If we removed the selected card, select the first available one, or null if empty
          const newSelectedId =
            state.selectedId === id
              ? newCards.length > 0
                ? newCards[0].id
                : null
              : state.selectedId;

          return {
            cards: newCards,
            selectedId: newSelectedId,
          };
        }),

      selectCard: (id) => set({ selectedId: id }),

      updateCard: (id, updates) =>
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === id ? { ...card, ...updates } : card,
          ),
        })),

      // Clone an existing card
      cloneCard: (id) =>
        set((state) => {
          const original = state.cards.find((c) => c.id === id);
          if (!original) return state;
          const cloned = { ...original, id: crypto.randomUUID() };
          return {
            cards: [...state.cards, cloned],
            selectedId: cloned.id,
          };
        }),

      // Update currently selected card directly
      updateSelectedCard: (updates) =>
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === state.selectedId ? { ...card, ...updates } : card,
          ),
        })),
    }),
    {
      name: "scripture-cards-storage", // key in localStorage
    },
  ),
);
