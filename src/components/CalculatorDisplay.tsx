import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { formatDisplayNumber } from '../utils/calculator';

interface CalculatorDisplayProps {
  expressionString: string;
  displayValue: string;
  memoryValue?: number;
  scanlinesEnabled: boolean;
  angleUnit?: 'DEG' | 'RAD';
}

export const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({
  expressionString,
  displayValue,
  memoryValue = 0,
  scanlinesEnabled,
  angleUnit,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(displayValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const formattedMain = formatDisplayNumber(displayValue);

  return (
    <div
      onClick={handleCopy}
      title="Clique para copiar resultado"
      className="w-full bg-[#0a0a0c] p-4 flex flex-col justify-end items-end h-[160px] display-shadow border-4 border-[#8b90a0] relative overflow-hidden group cursor-pointer select-text"
    >
      {/* Optional Top Badges */}
      <div className="absolute top-2 left-3 flex items-center gap-2 z-20 text-[11px] font-mono">
        {memoryValue !== 0 && (
          <span className="bg-[#4b8eff]/20 text-[#adc6ff] border border-[#4b8eff]/40 px-1.5 py-0.5 font-bold">
            M: {formatDisplayNumber(memoryValue)}
          </span>
        )}
        {angleUnit && (
          <span className="bg-[#353437] text-[#c1c6d7] px-1.5 py-0.5 border border-[#8b90a0]">
            {angleUnit}
          </span>
        )}
      </div>

      {/* Copy notification */}
      <div className="absolute top-2 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
        {copied ? (
          <span className="text-[#9fe8a0] flex items-center gap-1 text-[11px] font-mono bg-[#131315] px-2 py-0.5 border border-[#8b90a0]">
            <Check className="w-3.5 h-3.5" /> Copiado!
          </span>
        ) : (
          <span className="text-[#8b90a0] flex items-center gap-1 text-[11px] font-mono bg-[#131315]/80 px-2 py-0.5 border border-[#8b90a0]">
            <Copy className="w-3 h-3" /> Copiar
          </span>
        )}
      </div>

      {/* Expression Line (e.g. 1,234 × 5.6) */}
      <div className="font-mono text-[#d8e2ff] opacity-70 mb-1 sm:mb-2 w-full text-right truncate text-[15px] sm:text-[16px] z-10">
        {expressionString || '\u00A0'}
      </div>

      {/* Main Display Result (e.g. 6,910.4) */}
      <div className="font-mono text-[#d8e2ff] text-[42px] sm:text-[60px] font-bold w-full text-right tracking-tighter truncate leading-tight pb-1 z-10">
        {formattedMain}
      </div>

      {/* Scanline Effect Overlay */}
      {scanlinesEnabled && (
        <div className="absolute inset-0 crt-scanlines pointer-events-none opacity-50 z-0" />
      )}
    </div>
  );
};
