import React from 'react';
import { AngleUnit } from '../types';

interface ScientificKeypadProps {
  onDigit: (digit: string) => void;
  onOperator: (op: string) => void;
  onScientificFunc: (funcName: string) => void;
  onClear: () => void;
  onToggleSign: () => void;
  onPercent: () => void;
  onEquals: () => void;
  onDecimal: () => void;
  angleUnit: AngleUnit;
  onToggleAngleUnit: () => void;
  activeOperator?: string | null;
}

export const ScientificKeypad: React.FC<ScientificKeypadProps> = ({
  onDigit,
  onOperator,
  onScientificFunc,
  onClear,
  onToggleSign,
  onPercent,
  onEquals,
  onDecimal,
  angleUnit,
  onToggleAngleUnit,
  activeOperator,
}) => {
  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Scientific Function Grid */}
      <div className="grid grid-cols-5 gap-2 w-full p-2 bg-[#1b1b1d] border-2 border-[#414755]">
        <button
          onClick={onToggleAngleUnit}
          className="calc-btn-func text-[12px] font-bold bg-[#ce7f00] text-white"
          title="Alternar Graus/Radianos"
        >
          {angleUnit}
        </button>
        <button
          onClick={() => onScientificFunc('sin')}
          className="calc-btn-func text-[13px]"
        >
          sin
        </button>
        <button
          onClick={() => onScientificFunc('cos')}
          className="calc-btn-func text-[13px]"
        >
          cos
        </button>
        <button
          onClick={() => onScientificFunc('tan')}
          className="calc-btn-func text-[13px]"
        >
          tan
        </button>
        <button
          onClick={() => onScientificFunc('pi')}
          className="calc-btn-func text-[14px] font-bold text-[#4b8eff]"
        >
          π
        </button>

        <button
          onClick={() => onScientificFunc('sqrt')}
          className="calc-btn-func text-[13px]"
        >
          √x
        </button>
        <button
          onClick={() => onScientificFunc('sqr')}
          className="calc-btn-func text-[13px]"
        >
          x²
        </button>
        <button
          onClick={() => onOperator('^')}
          className="calc-btn-func text-[13px]"
        >
          xʸ
        </button>
        <button
          onClick={() => onScientificFunc('inv')}
          className="calc-btn-func text-[13px]"
        >
          1/x
        </button>
        <button
          onClick={() => onScientificFunc('e')}
          className="calc-btn-func text-[14px] font-bold text-[#4b8eff]"
        >
          e
        </button>

        <button
          onClick={() => onScientificFunc('ln')}
          className="calc-btn-func text-[13px]"
        >
          ln
        </button>
        <button
          onClick={() => onScientificFunc('log')}
          className="calc-btn-func text-[13px]"
        >
          log
        </button>
        <button
          onClick={() => onScientificFunc('fact')}
          className="calc-btn-func text-[13px]"
        >
          n!
        </button>

        <button
          onClick={() => onScientificFunc('(')}
          className="calc-btn-func text-[13px]"
        >
          (
        </button>
        <button
          onClick={() => onScientificFunc(')')}
          className="calc-btn-func text-[13px]"
        >
          )
        </button>
      </div>

      {/* Main Standard Grid */}
      <div className="grid grid-cols-4 gap-3 w-full p-2 bg-[#2a2a2c] border-2 border-[#414755]">
        {/* Row 1 */}
        <button
          onClick={onClear}
          className="calc-btn-func text-[#ffb4ab] font-bold"
        >
          C
        </button>
        <button onClick={onToggleSign} className="calc-btn-func font-bold">
          +/-
        </button>
        <button onClick={onPercent} className="calc-btn-func font-bold">
          %
        </button>
        <button
          onClick={() => onOperator('÷')}
          className={`calc-btn-op font-bold ${
            activeOperator === '÷' ? 'ring-2 ring-white brightness-125' : ''
          }`}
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
          className="calc-btn-op font-bold bg-[#4b8eff] text-[#001a41]"
        >
          =
        </button>
      </div>
    </div>
  );
};
