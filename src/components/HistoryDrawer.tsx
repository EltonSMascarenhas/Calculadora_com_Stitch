import React from 'react';
import { CalculationHistoryItem } from '../types';
import { HistoryView } from './HistoryView';
import { X } from 'lucide-react';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  historyItems: CalculationHistoryItem[];
  onSelectHistoryItem: (item: CalculationHistoryItem) => void;
  onClearHistory: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  historyItems,
  onSelectHistoryItem,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Box */}
      <div className="relative w-full max-w-sm bg-[#2a2a2c] border-l-4 border-[#8b90a0] h-full p-5 shadow-2xl z-10 flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#c1c6d7] hover:text-white p-1 border border-[#8b90a0] bg-[#1b1b1d]"
          title="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <HistoryView
          historyItems={historyItems}
          onSelectHistoryItem={onSelectHistoryItem}
          onClearHistory={onClearHistory}
          onCloseDrawer={onClose}
        />
      </div>
    </div>
  );
};
