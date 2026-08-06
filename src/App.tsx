import { useState, useEffect, useCallback } from 'react';
import {
  CalcMode,
  CalculationHistoryItem,
  CalculatorSettings,
} from './types';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { CalculatorDisplay } from './components/CalculatorDisplay';
import { StandardKeypad } from './components/StandardKeypad';
import { ScientificKeypad } from './components/ScientificKeypad';
import { GraphingView } from './components/GraphingView';
import { HistoryView } from './components/HistoryView';
import { HistoryDrawer } from './components/HistoryDrawer';
import { SettingsModal } from './components/SettingsModal';
import { playKeyClickSound } from './utils/audio';
import {
  parseDisplayNumber,
  sanitizeResult,
  calculate,
  evalTrig,
  factorial,
  formatDisplayNumber,
} from './utils/calculator';

export default function App() {
  const [currentMode, setCurrentMode] = useState<CalcMode>('STANDARD');

  // Calculator Core State (Initial preset matches screenshot example: 1,234 * 5.6 = 6,910.4)
  const [displayValue, setDisplayValue] = useState<string>('6910.4');
  const [expressionString, setExpressionString] = useState<string>('1,234 × 5.6');
  const [previousOperand, setPreviousOperand] = useState<number | null>(null);
  const [pendingOperator, setPendingOperator] = useState<string | null>(null);
  const [waitingForNewOperand, setWaitingForNewOperand] = useState<boolean>(true);
  const [memoryValue, setMemoryValue] = useState<number>(0);

  // History state
  const [historyItems, setHistoryItems] = useState<CalculationHistoryItem[]>([
    {
      id: '1',
      expression: '1,234 × 5.6',
      result: '6910.4',
      timestamp: new Date(),
      mode: 'STANDARD',
    },
  ]);

  // UI Panels state
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Settings
  const [settings, setSettings] = useState<CalculatorSettings>({
    soundEnabled: true,
    scanlinesEnabled: true,
    precision: 10,
    angleUnit: 'DEG',
    memoryValue: 0,
  });

  const playSound = useCallback(
    (type: 'num' | 'op' | 'func' | 'clear' = 'num') => {
      if (settings.soundEnabled) {
        playKeyClickSound(type);
      }
    },
    [settings.soundEnabled]
  );

  // Add history item
  const addHistoryRecord = useCallback(
    (expr: string, res: string) => {
      const newItem: CalculationHistoryItem = {
        id: Date.now().toString(),
        expression: expr,
        result: res,
        timestamp: new Date(),
        mode: currentMode,
      };
      setHistoryItems((prev) => [newItem, ...prev.slice(0, 49)]);
    },
    [currentMode]
  );

  // Keypad Handlers
  const handleDigit = useCallback(
    (digit: string) => {
      playSound('num');
      if (waitingForNewOperand) {
        setDisplayValue(digit);
        setWaitingForNewOperand(false);
      } else {
        if (displayValue === '0') {
          setDisplayValue(digit);
        } else {
          setDisplayValue((prev) => (prev.length < 16 ? prev + digit : prev));
        }
      }
    },
    [waitingForNewOperand, displayValue, playSound]
  );

  const handleDecimal = useCallback(() => {
    playSound('num');
    if (waitingForNewOperand) {
      setDisplayValue('0.');
      setWaitingForNewOperand(false);
    } else if (!displayValue.includes('.')) {
      setDisplayValue((prev) => prev + '.');
    }
  }, [waitingForNewOperand, displayValue, playSound]);

  const handleClear = useCallback(() => {
    playSound('clear');
    setDisplayValue('0');
    setExpressionString('');
    setPreviousOperand(null);
    setPendingOperator(null);
    setWaitingForNewOperand(false);
  }, [playSound]);

  const handleToggleSign = useCallback(() => {
    playSound('func');
    const val = parseDisplayNumber(displayValue);
    if (val !== 0) {
      const toggled = (-val).toString();
      setDisplayValue(toggled);
    }
  }, [displayValue, playSound]);

  const handlePercent = useCallback(() => {
    playSound('func');
    const currentVal = parseDisplayNumber(displayValue);
    let pctResult = currentVal / 100;

    if (previousOperand !== null && pendingOperator !== null) {
      pctResult = (previousOperand * currentVal) / 100;
    }

    const formattedPct = sanitizeResult(pctResult, settings.precision);
    setDisplayValue(formattedPct);
  }, [displayValue, previousOperand, pendingOperator, settings.precision, playSound]);

  const handleOperator = useCallback(
    (op: string) => {
      playSound('op');
      const currentVal = parseDisplayNumber(displayValue);

      if (previousOperand !== null && pendingOperator !== null && !waitingForNewOperand) {
        const res = calculate(previousOperand, currentVal, pendingOperator);
        const resStr = sanitizeResult(res, settings.precision);
        const expr = `${formatDisplayNumber(previousOperand)} ${pendingOperator} ${formatDisplayNumber(currentVal)}`;

        addHistoryRecord(expr, resStr);
        setDisplayValue(resStr);
        setPreviousOperand(parseFloat(resStr));
        setExpressionString(`${formatDisplayNumber(parseFloat(resStr))} ${op}`);
      } else {
        setPreviousOperand(currentVal);
        setExpressionString(`${formatDisplayNumber(currentVal)} ${op}`);
      }

      setPendingOperator(op);
      setWaitingForNewOperand(true);
    },
    [
      displayValue,
      previousOperand,
      pendingOperator,
      waitingForNewOperand,
      settings.precision,
      addHistoryRecord,
      playSound,
    ]
  );

  const handleEquals = useCallback(() => {
    playSound('op');
    if (previousOperand !== null && pendingOperator !== null) {
      const currentVal = parseDisplayNumber(displayValue);
      const res = calculate(previousOperand, currentVal, pendingOperator);
      const resStr = sanitizeResult(res, settings.precision);

      const expr = `${formatDisplayNumber(previousOperand)} ${pendingOperator} ${formatDisplayNumber(currentVal)}`;
      addHistoryRecord(expr, resStr);

      setExpressionString(`${expr} =`);
      setDisplayValue(resStr);
      setPreviousOperand(null);
      setPendingOperator(null);
      setWaitingForNewOperand(true);
    }
  }, [
    previousOperand,
    pendingOperator,
    displayValue,
    settings.precision,
    addHistoryRecord,
    playSound,
  ]);

  const handleScientificFunc = useCallback(
    (funcName: string) => {
      playSound('func');
      const val = parseDisplayNumber(displayValue);
      let resVal = val;
      let exprLabel = '';

      switch (funcName) {
        case 'sin':
        case 'cos':
        case 'tan':
          resVal = evalTrig(funcName, val, settings.angleUnit);
          exprLabel = `${funcName}(${formatDisplayNumber(val)})`;
          break;
        case 'pi':
          resVal = Math.PI;
          exprLabel = 'π';
          break;
        case 'e':
          resVal = Math.E;
          exprLabel = 'e';
          break;
        case 'sqrt':
          resVal = Math.sqrt(val);
          exprLabel = `√(${formatDisplayNumber(val)})`;
          break;
        case 'sqr':
          resVal = Math.pow(val, 2);
          exprLabel = `(${formatDisplayNumber(val)})²`;
          break;
        case 'inv':
          resVal = val !== 0 ? 1 / val : NaN;
          exprLabel = `1/(${formatDisplayNumber(val)})`;
          break;
        case 'ln':
          resVal = Math.log(val);
          exprLabel = `ln(${formatDisplayNumber(val)})`;
          break;
        case 'log':
          resVal = Math.log10(val);
          exprLabel = `log(${formatDisplayNumber(val)})`;
          break;
        case 'fact':
          resVal = factorial(val);
          exprLabel = `${formatDisplayNumber(val)}!`;
          break;
        default:
          return;
      }

      const resStr = sanitizeResult(resVal, settings.precision);
      if (exprLabel) {
        addHistoryRecord(exprLabel, resStr);
        setExpressionString(`${exprLabel} =`);
      }
      setDisplayValue(resStr);
      setWaitingForNewOperand(true);
    },
    [displayValue, settings.angleUnit, settings.precision, addHistoryRecord, playSound]
  );

  const handleMemoryCommand = useCallback(
    (cmd: 'MC' | 'MR' | 'M+' | 'M-' | 'MS') => {
      playSound('func');
      const currentVal = parseDisplayNumber(displayValue);

      switch (cmd) {
        case 'MC':
          setMemoryValue(0);
          break;
        case 'MR':
          setDisplayValue(memoryValue.toString());
          setWaitingForNewOperand(true);
          break;
        case 'M+':
          setMemoryValue((prev) => prev + currentVal);
          setWaitingForNewOperand(true);
          break;
        case 'M-':
          setMemoryValue((prev) => prev - currentVal);
          setWaitingForNewOperand(true);
          break;
        case 'MS':
          setMemoryValue(currentVal);
          setWaitingForNewOperand(true);
          break;
      }
    },
    [displayValue, memoryValue, playSound]
  );

  // Keyboard Event Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing into an input field (e.g. graphing input)
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (e.key >= '0' && e.key <= '9') {
        handleDigit(e.key);
      } else if (e.key === '.' || e.key === ',') {
        handleDecimal();
      } else if (e.key === '+') {
        handleOperator('+');
      } else if (e.key === '-') {
        handleOperator('-');
      } else if (e.key === '*') {
        handleOperator('×');
      } else if (e.key === '/') {
        e.preventDefault();
        handleOperator('÷');
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleEquals();
      } else if (e.key === 'Backspace') {
        playSound('num');
        setDisplayValue((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
      } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
        handleClear();
      } else if (e.key === '%') {
        handlePercent();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    handleDigit,
    handleDecimal,
    handleOperator,
    handleEquals,
    handleClear,
    handlePercent,
    playSound,
  ]);

  const handleSelectHistoryItem = (item: CalculationHistoryItem) => {
    setDisplayValue(item.result);
    setExpressionString(`${item.expression} =`);
    setWaitingForNewOperand(true);
  };

  return (
    <div className="bg-[#131315] text-[#e4e2e4] h-screen w-full flex overflow-hidden font-mono">
      {/* Sidebar Navigation */}
      <Sidebar
        currentMode={currentMode}
        onSelectMode={setCurrentMode}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content View Container */}
      <main className="flex-1 flex flex-col items-center justify-between relative w-full h-full bg-[#0e0e10] overflow-y-auto">
        {/* Top Header Bar */}
        <Header
          onToggleHistory={() => setIsHistoryDrawerOpen((prev) => !prev)}
          onToggleSettings={() => setIsSettingsModalOpen(true)}
          onToggleMobileMenu={() => setIsMobileMenuOpen(true)}
          isHistoryOpen={isHistoryDrawerOpen}
        />

        {/* Dynamic Mode Screen View */}
        <div className="w-full flex-1 flex items-center justify-center p-4">
          {currentMode === 'HISTORY' ? (
            <div className="w-full max-w-[460px] bg-[#131315] border-4 border-[#8b90a0] p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <HistoryView
                historyItems={historyItems}
                onSelectHistoryItem={(item) => {
                  handleSelectHistoryItem(item);
                  setCurrentMode('STANDARD');
                }}
                onClearHistory={() => setHistoryItems([])}
              />
            </div>
          ) : currentMode === 'GRAPHING' ? (
            <div className="w-full max-w-[460px] bg-[#131315] border-4 border-[#8b90a0] p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <GraphingView />
            </div>
          ) : (
            /* Calculator Core Shell (STANDARD or SCIENTIFIC mode) */
            <div className="w-full max-w-[460px] flex flex-col gap-5 bg-[#131315] border-4 border-[#8b90a0] p-5 sm:p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)] my-auto">
              {/* LCD Display */}
              <CalculatorDisplay
                expressionString={expressionString}
                displayValue={displayValue}
                memoryValue={memoryValue}
                scanlinesEnabled={settings.scanlinesEnabled}
                angleUnit={settings.angleUnit}
              />

              {/* Keypad Grid */}
              {currentMode === 'SCIENTIFIC' ? (
                <ScientificKeypad
                  onDigit={handleDigit}
                  onOperator={handleOperator}
                  onScientificFunc={handleScientificFunc}
                  onClear={handleClear}
                  onToggleSign={handleToggleSign}
                  onPercent={handlePercent}
                  onEquals={handleEquals}
                  onDecimal={handleDecimal}
                  angleUnit={settings.angleUnit}
                  onToggleAngleUnit={() =>
                    setSettings((s) => ({
                      ...s,
                      angleUnit: s.angleUnit === 'DEG' ? 'RAD' : 'DEG',
                    }))
                  }
                  activeOperator={pendingOperator}
                />
              ) : (
                <StandardKeypad
                  onDigit={handleDigit}
                  onOperator={handleOperator}
                  onClear={handleClear}
                  onToggleSign={handleToggleSign}
                  onPercent={handlePercent}
                  onEquals={handleEquals}
                  onDecimal={handleDecimal}
                  activeOperator={pendingOperator}
                />
              )}
            </div>
          )}
        </div>

        {/* Bottom subtle bar */}
        <footer className="w-full text-center py-2 text-[11px] text-[#8b90a0] select-none">
          PRECISION LOGIC - TACTILE RETRO BRUTALIST UI
        </footer>
      </main>

      {/* Slide-out History Drawer */}
      <HistoryDrawer
        isOpen={isHistoryDrawerOpen}
        onClose={() => setIsHistoryDrawerOpen(false)}
        historyItems={historyItems}
        onSelectHistoryItem={handleSelectHistoryItem}
        onClearHistory={() => setHistoryItems([])}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        settings={settings}
        onUpdateSettings={(newSet) => setSettings((s) => ({ ...s, ...newSet }))}
        onResetAll={() => {
          handleClear();
          setHistoryItems([]);
          setMemoryValue(0);
        }}
      />
    </div>
  );
}
