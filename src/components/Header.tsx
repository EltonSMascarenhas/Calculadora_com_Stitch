import React from 'react';
import { History, Settings, Menu } from 'lucide-react';

interface HeaderProps {
  onToggleHistory: () => void;
  onToggleSettings: () => void;
  onToggleMobileMenu: () => void;
  isHistoryOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleHistory,
  onToggleSettings,
  onToggleMobileMenu,
  isHistoryOpen,
}) => {
  return (
    <header className="flex justify-between items-center w-full px-4 py-3 max-w-[460px] mx-auto z-10 shrink-0">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden text-[#c1c6d7] hover:text-[#d8e2ff] transition-colors p-1 border-2 border-[#8b90a0] bg-[#2a2a2c] active:translate-y-0.5"
          title="Abrir Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="font-mono text-[#d8e2ff] text-[22px] sm:text-[24px] font-bold uppercase tracking-widest border-b-2 border-[#d8e2ff] pb-0.5 select-none">
          CALC_PREC
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onToggleHistory}
          className={`text-[#c1c6d7] hover:text-[#d8e2ff] transition-colors active:translate-y-0.5 p-1.5 border-2 ${
            isHistoryOpen ? 'bg-[#4b8eff] text-[#001a41] border-[#4b8eff]' : 'bg-[#2a2a2c] border-[#8b90a0]'
          }`}
          title="Histórico de Cálculos"
        >
          <History className="w-5 h-5" />
        </button>

        <button
          onClick={onToggleSettings}
          className="text-[#c1c6d7] hover:text-[#d8e2ff] transition-colors active:translate-y-0.5 p-1.5 border-2 border-[#8b90a0] bg-[#2a2a2c]"
          title="Configurações"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};
