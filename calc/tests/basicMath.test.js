import { add, sub, mul, div } from '../src/core/math/basicMath';

test('add works', () => {
  expect(add(2, 3)).toBe(5);
});

test('sub works', () => {
  expect(sub(5, 3)).toBe(2);
});

test('mul works', () => {
  expect(mul(4, 3)).toBe(12);
});

test('div works', () => {
  expect(div(10, 2)).toBe(5);
});

test('div by zero throws', () => {
  expect(() => div(10, 0)).toThrow('Division by zero');
});
