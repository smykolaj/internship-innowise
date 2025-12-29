import CalculatorEngine from '../src/core/CalculatorEngine';
import CalculatorState from '../src/core/CalculatorState';

describe('CalculatorEngine', () => {
  function makeEngine() {
    const state = new CalculatorState();
    const engine = new CalculatorEngine(state);
    return { state, engine };
  }

  // ---------- basic input ----------

  test('inputDigit and inputDecimalPoint build numbers correctly', () => {
    const { state, engine } = makeEngine();

    engine.inputDigit('1');
    engine.inputDigit('2');
    engine.inputDecimalPoint();
    engine.inputDigit('3');

    expect(state.displayValue).toBe('12.3');
    expect(engine.getDisplay()).toBe('12.3');
  });

  // ---------- binary operations: +, -, *, /, chaining, equals ----------

  describe('binary operations', () => {
    test('2 + 3 = 5', () => {
      const { state, engine } = makeEngine();

      engine.inputDigit('2');
      engine.setBinaryOperator('ADD');
      engine.inputDigit('3');
      engine.equals();

      expect(engine.getDisplay()).toBe('5');
      expect(state.leftOperand).toBe(5);
      expect(state.pendingOperator).toBeNull();
    });

    test('7 - 4 = 3', () => {
      const { engine } = makeEngine();

      engine.inputDigit('7');
      engine.setBinaryOperator('SUB');
      engine.inputDigit('4');
      engine.equals();

      expect(engine.getDisplay()).toBe('3');
    });

    test('6 * 5 = 30', () => {
      const { engine } = makeEngine();

      engine.inputDigit('6');
      engine.setBinaryOperator('MUL');
      engine.inputDigit('5');
      engine.equals();

      expect(engine.getDisplay()).toBe('30');
    });

    test('8 / 2 = 4', () => {
      const { engine } = makeEngine();

      engine.inputDigit('8');
      engine.setBinaryOperator('DIV');
      engine.inputDigit('2');
      engine.equals();

      expect(engine.getDisplay()).toBe('4');
    });

    test('chained operations: 2 + 3 + 4 = 9', () => {
      const { state, engine } = makeEngine();

      engine.inputDigit('2');
      engine.setBinaryOperator('ADD'); // left = 2

      engine.inputDigit('3');
      engine.setBinaryOperator('ADD'); // should compute 2 + 3 = 5 and keep ADD
      expect(engine.getDisplay()).toBe('5');
      expect(state.leftOperand).toBe(5);
      expect(state.pendingOperator).toBe('ADD');

      engine.inputDigit('4');
      engine.equals(); // 5 + 4

      expect(engine.getDisplay()).toBe('9');
      expect(state.leftOperand).toBe(9);
      expect(state.pendingOperator).toBeNull();
    });

    test('equals without pending operator does nothing', () => {
      const { engine } = makeEngine();

      engine.inputDigit('5');
      engine.equals();

      expect(engine.getDisplay()).toBe('5');
    });
  });

  // ---------- error handling: division by zero ----------

  describe('error handling', () => {
    test('division by zero sets error state', () => {
      const { state, engine } = makeEngine();

      engine.inputDigit('8');
      engine.setBinaryOperator('DIV');
      engine.inputDigit('0');
      engine.equals();

      expect(state.isError).toBe(true);
      expect(state.displayValue).toBe('Error');
    });

    test('after error, equals does nothing', () => {
      const { state, engine } = makeEngine();

      // force an error
      state.setError('Error');
      state.leftOperand = 10;
      state.pendingOperator = 'ADD';

      engine.equals();

      expect(state.displayValue).toBe('Error');
      expect(state.isError).toBe(true);
    });
  });

  // ---------- unary operations ----------

  describe('unary operations', () => {
    test('sqrt(9) = 3', () => {
      const { engine } = makeEngine();

      engine.inputDigit('9');
      engine.applyUnaryOperator('SQRT');

      expect(Number(engine.getDisplay())).toBeCloseTo(3, 5);
    });

    test('square(5) = 25', () => {
      const { engine } = makeEngine();

      engine.inputDigit('5');
      engine.applyUnaryOperator('SQUARE');

      expect(engine.getDisplay()).toBe('25');
    });

    test('change sign: SIGN(5) = -5', () => {
      const { engine } = makeEngine();

      engine.inputDigit('5');
      engine.applyUnaryOperator('SIGN');

      expect(engine.getDisplay()).toBe('-5');
    });

    test('factorial(5) = 120', () => {
      const { engine } = makeEngine();

      engine.inputDigit('5');
      engine.applyUnaryOperator('FACTORIAL');

      expect(engine.getDisplay()).toBe('120');
    });

    test('unary operation after error keeps error state', () => {
      const { state, engine } = makeEngine();

      state.setError('Error');
      engine.applyUnaryOperator('SQRT');

      expect(state.displayValue).toBe('Error');
      expect(state.isError).toBe(true);
    });
  });

  // ---------- clear / entry / backspace ----------

  describe('clear and backspace', () => {
    test('clearAll resets state', () => {
      const { state, engine } = makeEngine();

      engine.inputDigit('9');
      engine.setBinaryOperator('ADD');
      state.memoryValue = 50;
      state.isError = true;

      engine.clearAll();

      expect(state.displayValue).toBe('0');
      expect(state.leftOperand).toBeNull();
      expect(state.pendingOperator).toBeNull();
      expect(state.memoryValue).toBe(50);
      expect(state.isError).toBe(false);
      expect(state.isEnteringNewNumber).toBe(true);
    });

    test('clearEntry clears only current entry', () => {
      const { state, engine } = makeEngine();

      engine.inputDigit('9');
      engine.setBinaryOperator('ADD');
      // leftOperand should now be 9
      engine.inputDigit('5'); // current entry

      engine.clearEntry();

      expect(state.displayValue).toBe('0');
      expect(state.leftOperand).toBe(9);
      expect(state.pendingOperator).toBe('ADD');
    });

    test('backspace removes last digit via state', () => {
      const { state, engine } = makeEngine();

      engine.inputDigit('1');
      engine.inputDigit('2');
      engine.inputDigit('3');

      engine.backspace();

      expect(state.displayValue).toBe('12');
    });
  });

  // ---------- memory operations ----------

  describe('memory operations', () => {
    test('memoryAdd and memoryRecall', () => {
      const { state, engine } = makeEngine();

      // memory = 0, display = 0
      engine.inputDigit('5'); // display 5
      engine.memoryAdd(); // memory = 5

      engine.clearEntry(); // display 0
      engine.inputDigit('2'); // display 2
      engine.memoryAdd(); // memory = 7

      engine.clearEntry();
      engine.memoryRecall(); // display memory

      expect(state.memoryValue).toBe(7);
      expect(engine.getDisplay()).toBe('7');
    });

    test('memorySubtract and memoryClear', () => {
      const { state, engine } = makeEngine();

      state.memoryValue = 10;
      engine.inputDigit('3'); // display 3

      engine.memorySubtract(); // memory = 7
      expect(state.memoryValue).toBe(7);

      engine.memoryClear();
      expect(state.memoryValue).toBe(0);
    });
  });
});
