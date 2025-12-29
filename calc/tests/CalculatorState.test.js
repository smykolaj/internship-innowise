import CalculatorState from '../src/core/CalculatorState';

describe('CalculatorState', () => {
  // ---------- constructor / resetAll ----------

  test('constructor initializes default state via resetAll', () => {
    const state = new CalculatorState();

    expect(state.displayValue).toBe('0');
    expect(state.leftOperand).toBeNull();
    expect(state.rightOperand).toBeNull();
    expect(state.pendingOperator).toBeNull();
    expect(state.isEnteringNewNumber).toBe(true);
    expect(state.memoryValue).toBe(0);
    expect(state.isError).toBe(false);
  });

  test('resetAll restores initial values', () => {
    const state = new CalculatorState();

    state.displayValue = '123';
    state.leftOperand = 5;
    state.rightOperand = 10;
    state.pendingOperator = 'ADD';
    state.isEnteringNewNumber = false;
    state.memoryValue = 42;
    state.isError = true;

    state.resetAll();

    expect(state.displayValue).toBe('0');
    expect(state.leftOperand).toBeNull();
    expect(state.rightOperand).toBeNull();
    expect(state.pendingOperator).toBeNull();
    expect(state.isEnteringNewNumber).toBe(true);
    expect(state.memoryValue).toBe(42);
    expect(state.isError).toBe(false);
  });

  test('memory survives resetAll calls', () => {
    const state = new CalculatorState();

    state.memoryValue = 7;
    state.resetAll();

    expect(state.memoryValue).toBe(7);
  });

  // ---------- resetEntry ----------

  test('resetEntry clears only current entry and error flag', () => {
    const state = new CalculatorState();

    state.displayValue = '123';
    state.leftOperand = 99;
    state.memoryValue = 10;
    state.isEnteringNewNumber = false;
    state.isError = true;

    state.resetEntry();

    expect(state.displayValue).toBe('0');
    expect(state.isEnteringNewNumber).toBe(true);
    expect(state.isError).toBe(false);
    // other fields stay the same
    expect(state.leftOperand).toBe(99);
    expect(state.memoryValue).toBe(10);
  });

  // ---------- getCurrentNumber ----------

  describe('getCurrentNumber', () => {
    test('returns numeric value of displayValue', () => {
      const state = new CalculatorState();

      state.displayValue = '123';
      expect(state.getCurrentNumber()).toBe(123);

      state.displayValue = '-4.5';
      expect(state.getCurrentNumber()).toBe(-4.5);
    });

    test('handles "0." as 0', () => {
      const state = new CalculatorState();
      state.displayValue = '0.';
      expect(state.getCurrentNumber()).toBe(0);
    });
  });

  // ---------- setDisplayFromNumber ----------

  describe('setDisplayFromNumber', () => {
    test('sets display from number and resets flags', () => {
      const state = new CalculatorState();

      state.isEnteringNewNumber = false;
      state.isError = true;

      state.setDisplayFromNumber(42.5);

      expect(state.displayValue).toBe('42.5');
      expect(state.isEnteringNewNumber).toBe(true);
      expect(state.isError).toBe(false);
    });
  });

  // ---------- setError ----------

  describe('setError', () => {
    test('sets display to default "Error" and error flag', () => {
      const state = new CalculatorState();

      state.setError();

      expect(state.displayValue).toBe('Error');
      expect(state.isError).toBe(true);
    });

    test('sets custom error message and error flag', () => {
      const state = new CalculatorState();

      state.setError('Division by zero');

      expect(state.displayValue).toBe('Division by zero');
      expect(state.isError).toBe(true);
    });
  });

  // ---------- inputDigit ----------

  describe('inputDigit', () => {
    test('replaces initial 0 with first digit', () => {
      const state = new CalculatorState();

      state.inputDigit('5');

      expect(state.displayValue).toBe('5');
      expect(state.isEnteringNewNumber).toBe(false);
    });

    test('appends digits when already typing', () => {
      const state = new CalculatorState();

      state.inputDigit('1');
      state.inputDigit('2');
      state.inputDigit('3');

      expect(state.displayValue).toBe('123');
      expect(state.isEnteringNewNumber).toBe(false);
    });

    test('resets from error state on new digit', () => {
      const state = new CalculatorState();

      state.setError('Error');
      state.inputDigit('7');

      expect(state.displayValue).toBe('7');
      expect(state.isError).toBe(false);
      expect(state.isEnteringNewNumber).toBe(false);
    });
  });

  // ---------- inputDecimalPoint ----------

  describe('inputDecimalPoint', () => {
    test('starts new number as "0." when entering new number', () => {
      const state = new CalculatorState();

      state.inputDecimalPoint();

      expect(state.displayValue).toBe('0.');
      expect(state.isEnteringNewNumber).toBe(false);
    });

    test('appends decimal point if not present', () => {
      const state = new CalculatorState();

      state.inputDigit('1');
      state.inputDigit('2');
      state.inputDecimalPoint();
      state.inputDigit('3');

      expect(state.displayValue).toBe('12.3');
    });

    test('does not add second decimal point', () => {
      const state = new CalculatorState();

      state.displayValue = '1.2';
      state.isEnteringNewNumber = false;

      state.inputDecimalPoint();

      expect(state.displayValue).toBe('1.2');
    });

    test('resets from error state on decimal input', () => {
      const state = new CalculatorState();

      state.setError('Error');
      state.inputDecimalPoint();

      expect(state.displayValue).toBe('0.');
      expect(state.isError).toBe(false);
      expect(state.isEnteringNewNumber).toBe(false);
    });
  });

  // ---------- backspace ----------

  describe('backspace', () => {
    test('resets all on error state', () => {
      const state = new CalculatorState();

      state.displayValue = 'Error';
      state.isError = true;
      state.leftOperand = 10;

      state.backspace();

      expect(state.displayValue).toBe('0');
      expect(state.isError).toBe(false);
      expect(state.leftOperand).toBeNull();
    });

    test('removes pending operator and returns to left operand if second operand not started', () => {
      const state = new CalculatorState();

      state.leftOperand = 42;
      state.pendingOperator = 'ADD';
      state.displayValue = '0'; // what you usually show after pressing operator
      state.isEnteringNewNumber = true;

      state.backspace();

      expect(state.pendingOperator).toBeNull();
      expect(state.displayValue).toBe('42');
      expect(state.isEnteringNewNumber).toBe(false);
    });

    test('does nothing when enteringNewNumber and no pending operator', () => {
      const state = new CalculatorState();

      state.displayValue = '123';
      state.isEnteringNewNumber = true;
      state.pendingOperator = null;

      state.backspace();

      expect(state.displayValue).toBe('123');
    });

    test('removes last digit from multi-digit positive number', () => {
      const state = new CalculatorState();

      state.displayValue = '123';
      state.isEnteringNewNumber = false;

      state.backspace();

      expect(state.displayValue).toBe('12');
      expect(state.isEnteringNewNumber).toBe(false);
    });

    test('removes last digit from multi-digit negative number', () => {
      const state = new CalculatorState();

      state.displayValue = '-123';
      state.isEnteringNewNumber = false;

      state.backspace();

      expect(state.displayValue).toBe('-12');
    });

    test('resets to 0 when only one digit left', () => {
      const state = new CalculatorState();

      state.displayValue = '7';
      state.isEnteringNewNumber = false;

      state.backspace();

      expect(state.displayValue).toBe('0');
      expect(state.isEnteringNewNumber).toBe(true);
    });

    test('resets to 0 when negative single digit left', () => {
      const state = new CalculatorState();

      state.displayValue = '-5';
      state.isEnteringNewNumber = false;

      state.backspace();

      expect(state.displayValue).toBe('0');
      expect(state.isEnteringNewNumber).toBe(true);
    });
  });

  // ---------- memory operations ----------

  describe('memoryClear', () => {
    test('sets memoryValue to 0', () => {
      const state = new CalculatorState();

      state.memoryValue = 50;
      state.memoryClear();

      expect(state.memoryValue).toBe(0);
    });
  });

  describe('memoryAdd', () => {
    test('adds current number to memory when not in error state', () => {
      const state = new CalculatorState();

      state.memoryValue = 10;
      state.displayValue = '5';
      state.isError = false;

      state.memoryAdd();

      expect(state.memoryValue).toBe(15);
    });

    test('does nothing when in error state', () => {
      const state = new CalculatorState();

      state.memoryValue = 10;
      state.displayValue = '5';
      state.isError = true;

      state.memoryAdd();

      expect(state.memoryValue).toBe(10);
    });
  });

  describe('memorySubtract', () => {
    test('subtracts current number from memory when not in error state', () => {
      const state = new CalculatorState();

      state.memoryValue = 10;
      state.displayValue = '3';
      state.isError = false;

      state.memorySubtract();

      expect(state.memoryValue).toBe(7);
    });

    test('does nothing when in error state', () => {
      const state = new CalculatorState();

      state.memoryValue = 10;
      state.displayValue = '3';
      state.isError = true;

      state.memorySubtract();

      expect(state.memoryValue).toBe(10);
    });
  });

  describe('memoryRecall', () => {
    test('sets display from memory and clears error flag', () => {
      const state = new CalculatorState();

      state.memoryValue = 25;
      state.displayValue = '999';
      state.isError = true;

      state.memoryRecall();

      expect(state.displayValue).toBe('25');
      expect(state.isError).toBe(false);
      expect(state.isEnteringNewNumber).toBe(true);
    });
  });
});
