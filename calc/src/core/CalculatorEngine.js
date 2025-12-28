import CalculatorState from './CalculatorState';
import {
  cbrt,
  changeSign,
  cube,
  factorial,
  inverse,
  percent,
  pow,
  root,
  sqrt,
  square,
  tenPow,
} from './math/advancedMath';
import { add, div, mul, sub } from './math/basicMath';

const BINARY_OPERATORS = {
  ADD: add,
  SUB: sub,
  MUL: mul,
  DIV: div,
  POW: pow,
  ROOT: root,
  PERCENT: percent,
};

const UNARY_OPERATORS = {
  SIGN: changeSign,
  SQUARE: square,
  CUBE: cube,
  TEN_POW: tenPow,
  INVERSE: inverse,
  SQRT: sqrt,
  CBRT: cbrt,
  FACTORIAL: factorial,
};

export default class CalculatorEngine {
  constructor(state = new CalculatorState()) {
    this.state = state;
  }

  inputDigit(digit) {
    this.state.inputDigit(digit);
  }

  inputDecimalPoint() {
    this.state.inputDecimalPoint();
  }

  setBinaryOperator(opType) {
    if (this.state.isError) return;

    const current = this.state.getCurrentNumber();
    const hasPendingOperator = this.state.pendingOperator !== null;

    if (!hasPendingOperator) {
      this.state.leftOperand = current;
    } else if (!this.state.isEnteringNewNumber) {
      this._applyBinary(this.state.pendingOperator, current);
    }

    this.state.pendingOperator = opType;
    this.state.isEnteringNewNumber = true;
  }

  equals() {
    if (this.state.isError) return;

    if (
      this.state.pendingOperator === null ||
      this.state.leftOperand === null
    ) {
      return;
    }

    const right = this.state.getCurrentNumber();
    this._applyBinary(this.state.pendingOperator, right);

    this.state.pendingOperator = null;
    this.state.isEnteringNewNumber = true;
  }

  _applyBinary(opType, rightValue) {
    const fn = BINARY_OPERATORS[opType];
    if (!fn) {
      this.state.setError('Op?');
      return;
    }

    const left = this.state.leftOperand;

    try {
      const result = fn(left, rightValue);
      this.state.leftOperand = result;
      this.state.setDisplayFromNumber(result);
    } catch (e) {
      this.state.setError('Error');
    }
  }

  applyUnaryOperator(opType) {
    if (this.state.isError) return;

    const fn = UNARY_OPERATORS[opType];
    if (!fn) {
      this.state.setError('Op?');
      return;
    }

    const current = this.state.getCurrentNumber();

    try {
      const result = fn(current);
      this.state.setDisplayFromNumber(result);
    } catch (e) {
      this.state.setError('Error');
    }
  }

  clearAll() {
    this.state.resetAll();
  }

  clearEntry() {
    this.state.resetEntry();
  }

  backspace() {
    this.state.backspace();
  }

  memoryClear() {
    this.state.memoryClear();
  }

  memoryAdd() {
    this.state.memoryAdd();
  }

  memorySubtract() {
    this.state.memorySubtract();
  }

  memoryRecall() {
    this.state.memoryRecall();
  }

  getDisplay() {
    return this.state.displayValue;
  }
}
