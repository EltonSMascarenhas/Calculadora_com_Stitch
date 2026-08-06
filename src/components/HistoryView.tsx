import React from 'react';
import { CalculationHistoryItem } from '../types';
import { Trash2, Copy, ArrowRight, Clock } from 'lucide-react';
import { formatDisplayNumber } from '../utils/calculator';

interface HistoryViewProps {
  historyItems: CalculationHistoryItem[];
  onSelectHistoryItem: (item: CalculationHistoryItem) => void;
  onClearHistory: () => void;
  onCloseDrawer?: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  historyItems,
  onSelectHistoryItem,
  onClearHistory,
  onCloseDrawer,
}) => {
  return (
    <div className="flex flex-col h-full w-full gap-4">
      {/* Top Title Bar */}
      <div className="flex items-center justify-between pb-2 border-b-2 border-[#414755]">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#adc6ff]" />
          <h2 className="font-mono font-bold text-[#d8e2ff] text-[16px] uppercase tracking-wider">
            HISTÓRICO DE CÁLCULOS
          </h2>
        </div>

        {historyItems.length > 0 && (
          <button
            onClick={onClearHistory}
            className="flex items-center gap-1 font-mono text-[12px] text-[#ffb4ab] hover:text-white bg-[#93000a]/40 hover:bg-[#93000a] px-2 py-1 border border-[#ffb4ab]/40 transition-colors"
            title="Limpar Histórico"
          >
            <Trash2 className="w-3.5 h-3.5" /> Limpar
          </button>
        )}
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-2.5 pr-1 max-h-[380px] scrollbar-thin">
        {historyItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center text-[#8b90a0] font-mono gap-2">
            <Clock className="w-8 h-8 stroke-1 opacity-50" />
            <p className="text-[14px]">Nenhum cálculo registrado ainda.</p>
            <p className="text-[12px] opacity-75">
              Faça operações na calculadora para salvá-las aqui.
            </p>
          </div>
        ) : (
          historyItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#1b1b1d] border-2 border-[#414755] hover:border-[#4b8eff] p-3 flex flex-col gap-1 transition-all group cursor-pointer"
              onClick={() => {
                onSelectHistoryItem(item);
                if (onCloseDrawer) onCloseDrawer();
              }}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#8b90a0]">
                <span>{item.mode}</span>
                <span>
                  {new Date(item.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}
                </span>
              </div>

              <div className="font-mono text-[#c1c6d7] text-[13px] text-right truncate">
                {item.expression} =
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-[#4b8eff] group-hover:underline flex items-center gap-1 font-mono">
                  Carregar <ArrowRight className="w-3 h-3" />
                </span>
                <span className="font-mono font-bold text-[#d8e2ff] text-[18px]">
                  {formatDisplayNumber(item.result)}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
