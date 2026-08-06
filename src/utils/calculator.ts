import { AngleUnit } from '../types';

/**
 * Format a number string or number with thousands separator while keeping standard decimal formatting.
 * e.g., 6910.4 -> "6,910.4"
 */
export function formatDisplayNumber(numStr: string | number): string {
  if (numStr === '' || numStr === null || numStr === undefined) return '0';
  const str = String(numStr);

  if (str === 'Error' || str === 'NaN' || str === 'Infinity' || str === '-Infinity') {
    return str;
  }

  // Handle scientific notation e.g. 1e+20
  if (str.includes('e') || str.includes('E')) {
    return str;
  }

  const parts = str.split('.');
  const integerPart = parts[0];
  const decimalPart = parts.length > 1 ? parts[1] : null;

  // Format integer portion with commas
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  if (decimalPart !== null) {
    return `${formattedInteger}.${decimalPart}`;
  }

  return formattedInteger;
}

/**
 * Strips formatting commas for clean numeric parsing.
 */
export function parseDisplayNumber(formattedStr: string): number {
  const clean = formattedStr.replace(/,/g, '');
  return parseFloat(clean) || 0;
}

/**
 * Fixes floating point inaccuracies (e.g., 0.1 + 0.2 = 0.30000000000000004 -> 0.3)
 */
export function sanitizeResult(value: number, maxPrecision = 10): string {
  if (isNaN(value)) return 'Error';
  if (!isFinite(value)) return 'Div por 0';

  // If integer
  if (Number.isInteger(value)) {
    return value.toString();
  }

  // Convert to fixed precision and trim trailing zeros
  const fixed = value.toFixed(maxPrecision);
  const trimmed = parseFloat(fixed).toString();
  return trimmed;
}

/**
 * Factorial calculation
 */
export function factorial(n: number): number {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  if (n > 170) return Infinity; // Prevent overflow
  let result = 1;
  for (let i = 2; i <= Math.floor(n); i++) {
    result *= i;
  }
  return result;
}

/**
 * Evaluate trig functions according to DEG / RAD setting
 */
export function evalTrig(
  fn: 'sin' | 'cos' | 'tan',
  value: number,
  angleUnit: AngleUnit
): number {
  const rad = angleUnit === 'DEG' ? (value * Math.PI) / 180 : value;
  switch (fn) {
    case 'sin':
      return Math.sin(rad);
    case 'cos':
      return Math.cos(rad);
    case 'tan':
      return Math.tan(rad);
  }
}

/**
 * Evaluate arithmetic operations
 */
export function calculate(
  a: number,
  b: number,
  operator: string
): number {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '×':
    case '*':
      return a * b;
    case '÷':
    case '/':
      if (b === 0) return NaN;
      return a / b;
    case '^':
    case 'xʸ':
      return Math.pow(a, b);
    default:
      return b;
  }
}
