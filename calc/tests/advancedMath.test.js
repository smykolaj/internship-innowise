import {
  changeSign,
  percent,
  square,
  cube,
  pow,
  tenPow,
  inverse,
  sqrt,
  cbrt,
  root,
  factorial,
} from '../src/core/math/advancedMath';

// CHANGE SIGN (±)
describe('changeSign', () => {
  test('flips positive to negative', () => {
    expect(changeSign(5)).toBe(-5);
  });

  test('flips negative to positive', () => {
    expect(changeSign(-3)).toBe(3);
  });

  test('zero stays zero', () => {
    expect(changeSign(0)).toBe(0);
  });
});

// PERCENT
// Assumption: percent(base, value) = base * (value / 100)
describe('percent', () => {
  test('simple percent of a base', () => {
    expect(percent(200, 10)).toBe(20); // 10% of 200
  });

  test('50 percent of 50', () => {
    expect(percent(50, 50)).toBe(25);
  });

  test('percent of zero base is zero', () => {
    expect(percent(0, 50)).toBe(0);
  });

  test('negative percent value works', () => {
    expect(percent(100, -10)).toBe(-10);
  });
});

// SQUARE
describe('square', () => {
  test('square of positive number', () => {
    expect(square(5)).toBe(25);
  });

  test('square of negative number', () => {
    expect(square(-4)).toBe(16);
  });

  test('square of zero', () => {
    expect(square(0)).toBe(0);
  });
});

// CUBE
describe('cube', () => {
  test('cube of positive number', () => {
    expect(cube(3)).toBe(27);
  });

  test('cube of negative number', () => {
    expect(cube(-2)).toBe(-8);
  });

  test('cube of zero', () => {
    expect(cube(0)).toBe(0);
  });
});

// POW (x^y)
describe('pow', () => {
  test('base to zero power is 1', () => {
    expect(pow(2, 0)).toBe(1);
    expect(pow(10, 0)).toBe(1);
  });

  test('positive integer exponent', () => {
    expect(pow(2, 3)).toBe(8);
    expect(pow(5, 1)).toBe(5);
  });

  test('negative exponent', () => {
    expect(pow(2, -1)).toBeCloseTo(0.5);
    expect(pow(4, -2)).toBeCloseTo(1 / 16);
  });

  test('negative base with odd exponent', () => {
    expect(pow(-2, 3)).toBe(-8);
  });

  test('negative base with even exponent', () => {
    expect(pow(-2, 2)).toBe(4);
  });
});

// TEN POW (10^x)
describe('tenPow', () => {
  test('10 to positive exponent', () => {
    expect(tenPow(1)).toBe(10);
    expect(tenPow(2)).toBe(100);
  });

  test('10 to zero exponent', () => {
    expect(tenPow(0)).toBe(1);
  });

  test('10 to negative exponent', () => {
    expect(tenPow(-1)).toBeCloseTo(0.1);
  });
});

// INVERSE (1/x)
describe('inverse', () => {
  test('inverse of positive number', () => {
    expect(inverse(2)).toBe(0.5);
  });

  test('inverse of negative number', () => {
    expect(inverse(-4)).toBe(-0.25);
  });

  test('inverse of 1 is 1', () => {
    expect(inverse(1)).toBe(1);
  });

  test('division by zero throws', () => {
    expect(() => inverse(0)).toThrow();
  });
});

// SQRT (square root)
describe('sqrt', () => {
  test('sqrt of perfect squares', () => {
    expect(sqrt(0)).toBe(0);
    expect(sqrt(1)).toBe(1);
    expect(sqrt(4)).toBe(2);
    expect(sqrt(9)).toBe(3);
  });

  test('sqrt of non-perfect square is approximate', () => {
    expect(sqrt(2)).toBeCloseTo(1.414, 3);
  });

  test('sqrt of negative throws', () => {
    expect(() => sqrt(-1)).toThrow();
  });
});

// CBRT (cube root)
describe('cbrt', () => {
  test('cbrt of positive perfect cubes', () => {
    expect(cbrt(0)).toBe(0);
    expect(cbrt(8)).toBe(2);
    expect(cbrt(27)).toBe(3);
  });

  test('cbrt of negative number', () => {
    expect(cbrt(-8)).toBe(-2);
  });

  test('cbrt of non-perfect cube is approximate', () => {
    expect(cbrt(2)).toBeCloseTo(1.26, 2);
  });
});

// ROOT (y-th root of x)
describe('root', () => {
  test('simple roots', () => {
    expect(root(4, 2)).toBe(2); // sqrt(4)
    expect(root(27, 3)).toBe(3); // cbrt(27)
    expect(root(16, 4)).toBe(2);
  });

  test('degree 1 returns the number itself', () => {
    expect(root(5, 1)).toBe(5);
  });

  test('negative base with odd degree', () => {
    expect(root(-27, 3)).toBe(-3);
  });

  test('negative base with even degree throws', () => {
    expect(() => root(-16, 2)).toThrow();
  });
  test('negative degree  works', () => {
    expect(root(4, -2)).toBe(1 / 2);
  });
  test('zero degree throws', () => {
    expect(() => root(4, 0)).toThrow();
  });
});

// FACTORIAL
describe('factorial', () => {
  test('factorial of 0 is 1', () => {
    expect(factorial(0)).toBe(1);
  });

  test('factorial of 1 is 1', () => {
    expect(factorial(1)).toBe(1);
  });

  test('factorial of small positive integers', () => {
    expect(factorial(3)).toBe(6);
    expect(factorial(5)).toBe(120);
  });

  test('factorial of negative throws', () => {
    expect(() => factorial(-1)).toThrow();
  });

  test('factorial of non-integer throws', () => {
    expect(() => factorial(3.5)).toThrow();
  });
});
