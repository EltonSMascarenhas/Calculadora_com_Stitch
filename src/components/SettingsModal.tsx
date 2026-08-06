import React from 'react';
import { CalculatorSettings } from '../types';
import { X, Volume2, VolumeX, Monitor, Hash, RotateCcw } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: CalculatorSettings;
  onUpdateSettings: (newSettings: Partial<CalculatorSettings>) => void;
  onResetAll: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onResetAll,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-md bg-[#2a2a2c] border-4 border-[#8b90a0] shadow-[8px_8px_0px_rgba(0,0,0,1)] p-6 z-10 font-mono">
        <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-[#414755]">
          <h2 className="font-bold text-[18px] text-[#d8e2ff] uppercase tracking-wider">
            CONFIGURAÇÕES DE PRECISÃO
          </h2>
          <button
            onClick={onClose}
            className="text-[#c1c6d7] hover:text-white p-1 border border-[#8b90a0] bg-[#1b1b1d]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {/* Sound Toggle */}
          <div className="flex items-center justify-between p-3 bg-[#1b1b1d] border border-[#414755]">
            <div className="flex items-center gap-2 text-[#d8e2ff] text-[14px]">
              {settings.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-[#4b8eff]" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#8b90a0]" />
              )}
              <span>Efeitos Sonoros Retrô</span>
            </div>
            <button
              onClick={() =>
                onUpdateSettings({ soundEnabled: !settings.soundEnabled })
              }
              className={`px-3 py-1 font-bold text-[12px] border ${
                settings.soundEnabled
                  ? 'bg-[#4b8eff] text-[#001a41] border-[#4b8eff]'
                  : 'bg-[#353437] text-[#c1c6d7] border-[#8b90a0]'
              }`}
            >
              {settings.soundEnabled ? 'LIGADO' : 'DESLIGADO'}
            </button>
          </div>

          {/* CRT Scanline Toggle */}
          <div className="flex items-center justify-between p-3 bg-[#1b1b1d] border border-[#414755]">
            <div className="flex items-center gap-2 text-[#d8e2ff] text-[14px]">
              <Monitor className="w-4 h-4 text-[#4b8eff]" />
              <span>Efeito CRT Scanlines</span>
            </div>
            <button
              onClick={() =>
                onUpdateSettings({ scanlinesEnabled: !settings.scanlinesEnabled })
              }
              className={`px-3 py-1 font-bold text-[12px] border ${
                settings.scanlinesEnabled
                  ? 'bg-[#4b8eff] text-[#001a41] border-[#4b8eff]'
                  : 'bg-[#353437] text-[#c1c6d7] border-[#8b90a0]'
              }`}
            >
              {settings.scanlinesEnabled ? 'LIGADO' : 'DESLIGADO'}
            </button>
          </div>

          {/* Precision Places */}
          <div className="flex items-center justify-between p-3 bg-[#1b1b1d] border border-[#414755]">
            <div className="flex items-center gap-2 text-[#d8e2ff] text-[14px]">
              <Hash className="w-4 h-4 text-[#4b8eff]" />
              <span>Casas Decimais Max</span>
            </div>
            <select
              value={settings.precision}
              onChange={(e) =>
                onUpdateSettings({ precision: Number(e.target.value) })
              }
              className="bg-[#2a2a2c] text-[#d8e2ff] border border-[#8b90a0] px-2 py-1 text-[13px] focus:outline-none focus:border-[#4b8eff]"
            >
              <option value={2}>2 casas</option>
              <option value={4}>4 casas</option>
              <option value={6}>6 casas</option>
              <option value={8}>8 casas</option>
              <option value={10}>10 casas (Padrão)</option>
            </select>
          </div>

          {/* Angle Unit */}
          <div className="flex items-center justify-between p-3 bg-[#1b1b1d] border border-[#414755]">
            <div className="text-[#d8e2ff] text-[14px]">Unidade Angular</div>
            <div className="flex border border-[#8b90a0]">
              <button
                onClick={() => onUpdateSettings({ angleUnit: 'DEG' })}
                className={`px-3 py-1 font-bold text-[12px] ${
                  settings.angleUnit === 'DEG'
                    ? 'bg-[#ce7f00] text-white'
                    : 'bg-[#2a2a2c] text-[#c1c6d7]'
                }`}
              >
                DEG
              </button>
              <button
                onClick={() => onUpdateSettings({ angleUnit: 'RAD' })}
                className={`px-3 py-1 font-bold text-[12px] ${
                  settings.angleUnit === 'RAD'
                    ? 'bg-[#ce7f00] text-white'
                    : 'bg-[#2a2a2c] text-[#c1c6d7]'
                }`}
              >
                RAD
              </button>
            </div>
          </div>

          {/* Reset All */}
          <button
            onClick={() => {
              onResetAll();
              onClose();
            }}
            className="mt-2 flex items-center justify-center gap-2 p-3 bg-[#93000a] hover:bg-[#b00010] text-white font-bold text-[13px] border-2 border-[#ffb4ab]/40 transition-colors"
          >
            <RotateCcw className="w-4 h-4" /> Resetar Calculadora
          </button>
        </div>
      </div>
    </div>
  );
};
