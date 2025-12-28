export default class CalculatorState {
  constructor() {
    this.resetAll();
  }

  resetAll() {
    this.displayValue = '0';
    this.leftOperand = null;
    this.rightOperand = null;
    this.pendingOperator = null;
    this.isEnteringNewNumber = true;
    this.memoryValue = 0;
    this.isError = false;
  }

  resetEntry() {
    this.displayValue = '0';
    this.isEnteringNewNumber = true;
    this.isError = false;
  }

  getCurrentNumber() {
    return +this.displayValue;
  }

  setDisplayFromNumber(number) {
    this.displayValue = number + '';
    this.isEnteringNewNumber = true;
    this.isError = false;
  }

  setError(message = 'Error') {
    this.displayValue = message;
    this.isError = true;
  }

  inputDigit(digit) {
    if (this.isError) {
      this.resetAll();
    }
    if (this.isEnteringNewNumber || this.displayValue === '0') {
      this.displayValue = String(digit);
      this.isEnteringNewNumber = false;
    } else {
      this.displayValue += String(digit);
    }
  }

  inputDecimalPoint() {
    if (this.isError) {
      this.resetAll();
    }

    if (this.isEnteringNewNumber) {
      this.displayValue = '0.';
      this.isEnteringNewNumber = false;
    } else if (!this.displayValue.includes('.')) {
      this.displayValue += '.';
    }
  }

  backspace() {
    if (this.isError) {
      this.resetAll();
      return;
    }

    if (this.pendingOperator !== null && this.isEnteringNewNumber) {
      this.pendingOperator = null;

      if (this.leftOperand !== null) {
        this.displayValue = String(this.leftOperand);
      }

      this.isEnteringNewNumber = false;
      return;
    }

    const value = this.displayValue;

    if (this.isEnteringNewNumber) {
      return;
    }

    if (value.length <= 1 || (value.length === 2 && value.startsWith('-'))) {
      this.displayValue = '0';
      this.isEnteringNewNumber = true;
      return;
    }

    this.displayValue = value.slice(0, -1);
  }

  memoryClear() {
    this.memoryValue = 0;
  }

  memoryAdd() {
    if (this.isError) return;
    this.memoryValue += this.getCurrentNumber();
  }

  memorySubtract() {
    if (this.isError) return;
    this.memoryValue -= this.getCurrentNumber();
  }

  memoryRecall() {
    this.setDisplayFromNumber(this.memoryValue);
  }
}
