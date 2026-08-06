import React from 'react';

interface StandardKeypadProps {
  onDigit: (digit: string) => void;
  onOperator: (op: string) => void;
  onClear: () => void;
  onToggleSign: () => void;
  onPercent: () => void;
  onEquals: () => void;
  onDecimal: () => void;
  activeOperator?: string | null;
}

export const StandardKeypad: React.FC<StandardKeypadProps> = ({
  onDigit,
  onOperator,
  onClear,
  onToggleSign,
  onPercent,
  onEquals,
  onDecimal,
  activeOperator,
}) => {
  return (
    <div className="grid grid-cols-4 gap-4 w-full p-2 bg-[#2a2a2c] border-2 border-[#414755]">
      {/* Row 1 */}
      <button
        onClick={onClear}
        className="calc-btn-func text-[#ffb4ab] font-bold"
        title="Clear (C)"
      >
        C
      </button>
      <button
        onClick={onToggleSign}
        className="calc-btn-func font-bold"
        title="Toggle Sign (+/-)"
      >
        +/-
      </button>
      <button
        onClick={onPercent}
        className="calc-btn-func font-bold"
        title="Percentage (%)"
      >
        %
      </button>
      <button
        onClick={() => onOperator('÷')}
        className={`calc-btn-op font-bold ${
          activeOperator === '÷' ? 'ring-2 ring-white brightness-125' : ''
        }`}
        title="Divide (÷)"
      >
        ÷
      </button>

      {/* Row 2 */}
      <button onClick={() => onDigit('7')} className="calc-btn-num">
        7
      </button>
      <button onClick={() => onDigit('8')} className="calc-btn-num">
        8
      </button>
      <button onClick={() => onDigit('9')} className="calc-btn-num">
        9
      </button>
      <button
        onClick={() => onOperator('×')}
        className={`calc-btn-op font-bold ${
          activeOperator === '×' ? 'ring-2 ring-white brightness-125' : ''
        }`}
        title="Multiply (×)"
      >
        ×
      </button>

      {/* Row 3 */}
      <button onClick={() => onDigit('4')} className="calc-btn-num">
        4
      </button>
      <button onClick={() => onDigit('5')} className="calc-btn-num">
        5
      </button>
      <button onClick={() => onDigit('6')} className="calc-btn-num">
        6
      </button>
      <button
        onClick={() => onOperator('-')}
        className={`calc-btn-op font-bold ${
          activeOperator === '-' ? 'ring-2 ring-white brightness-125' : ''
        }`}
        title="Subtract (-)"
      >
        -
      </button>

      {/* Row 4 */}
      <button onClick={() => onDigit('1')} className="calc-btn-num">
        1
      </button>
      <button onClick={() => onDigit('2')} className="calc-btn-num">
        2
      </button>
      <button onClick={() => onDigit('3')} className="calc-btn-num">
        3
      </button>
      <button
        onClick={() => onOperator('+')}
        className={`calc-btn-op font-bold ${
          activeOperator === '+' ? 'ring-2 ring-white brightness-125' : ''
        }`}
        title="Add (+)"
      >
        +
      </button>

      {/* Row 5 */}
      <button
        onClick={() => onDigit('0')}
        className="calc-btn-num col-span-2 text-left pl-8 justify-start"
      >
        0
      </button>
      <button onClick={onDecimal} className="calc-btn-num font-bold">
        .
      </button>
      <button
        onClick={onEquals}
        className="calc-btn-op font-bold bg-[#adc6ff] text-[#002e69]"
        title="Equals (=)"
      >
        =
      </button>
    </div>
  );
};
