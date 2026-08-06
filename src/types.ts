export type CalcMode = 'STANDARD' | 'SCIENTIFIC' | 'GRAPHING' | 'HISTORY';

export type AngleUnit = 'DEG' | 'RAD';

export interface CalculationHistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: Date;
  mode: CalcMode;
}

export interface CalculatorSettings {
  soundEnabled: boolean;
  scanlinesEnabled: boolean;
  precision: number; // Decimal places limit (e.g., 6)
  angleUnit: AngleUnit;
  memoryValue: number;
}

export interface CalculatorState {
  displayValue: string;
  expressionString: string;
  previousOperand: number | null;
  pendingOperator: string | null;
  waitingForNewOperand: boolean;
  memory: number;
  isError: boolean;
  errorMessage: string | null;
}
