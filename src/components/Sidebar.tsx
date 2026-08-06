import React from 'react';
import { CalcMode } from '../types';
import { Calculator, FlaskConical, LineChart, History, User, X } from 'lucide-react';

interface SidebarProps {
  currentMode: CalcMode;
  onSelectMode: (mode: CalcMode) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentMode,
  onSelectMode,
  isOpenMobile,
  onCloseMobile,
}) => {
  const menuItems: { id: CalcMode; label: string; icon: React.ReactNode }[] = [
    { id: 'STANDARD', label: 'STANDARD', icon: <Calculator className="w-5 h-5" /> },
    { id: 'SCIENTIFIC', label: 'SCIENTIFIC', icon: <FlaskConical className="w-5 h-5" /> },
    { id: 'GRAPHING', label: 'GRAPHING', icon: <LineChart className="w-5 h-5" /> },
    { id: 'HISTORY', label: 'HISTORY', icon: <History className="w-5 h-5" /> },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-black/70 z-40 md:hidden backdrop-blur-sm"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed md:static top-0 left-0 bottom-0 z-50 flex flex-col h-full w-64 p-4 bg-[#2a2a2c] border-r-4 border-[#8b90a0] shrink-0 transition-transform duration-200 ease-in-out ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header Profile / Logo */}
        <div className="mb-8 px-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#353437] flex items-center justify-center border-2 border-[#8b90a0] shrink-0">
              <User className="w-5 h-5 text-[#8b90a0]" />
            </div>
            <div>
              <h2 className="font-mono text-[#4b8eff] font-bold text-[16px] tracking-wider uppercase leading-tight">
                CALCULATOR
              </h2>
              <p className="font-mono text-[#c1c6d7] text-[11px] tracking-tight">
                V2.4.0_BRUT
              </p>
            </div>
          </div>

          <button
            onClick={onCloseMobile}
            className="md:hidden p-1 text-[#c1c6d7] hover:text-white"
            title="Fechar Menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1">
          <ul className="flex flex-col gap-2">
            {menuItems.map((item) => {
              const isActive = currentMode === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onSelectMode(item.id);
                      onCloseMobile();
                    }}
                    className={`w-full flex items-center gap-3 p-3 font-mono font-bold text-[15px] tracking-wide transition-all border-2 text-left ${
                      isActive
                        ? 'bg-[#4b8eff] text-[#001a41] border-[#4b8eff] shadow-[2px_2px_0px_rgba(0,0,0,0.5)]'
                        : 'text-[#c1c6d7] bg-transparent border-transparent hover:bg-[#353437] hover:border-[#8b90a0]'
                    }`}
                  >
                    <span className={isActive ? 'text-[#001a41]' : 'text-[#8b90a0]'}>
                      {item.icon}
                    </span>
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer info */}
        <div className="pt-4 border-t-2 border-[#414755] text-center">
          <p className="font-mono text-[11px] text-[#8b90a0]">
            PRECISION ENGINE 64-BIT
          </p>
        </div>
      </aside>
    </>
  );
};
