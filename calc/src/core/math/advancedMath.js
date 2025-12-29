// ----------------- numeric helpers & constants -----------------

const TERM_EPS = 1e-10; // for ln/exp series convergence
const INT_EPS = 1e-6; // for "almost integer" checks
const POW_DECIMALS = 6; // rounding precision for pow

function roundInt(x) {
  // integer rounding that works for negatives too
  return x >= 0 ? (x + 0.5) | 0 : (x - 0.5) | 0;
}

function roundToPrecision(x, decimals = POW_DECIMALS) {
  const factor = 10 ** decimals;
  return roundInt(x * factor) / factor;
}

// ----------------- basic helpers -----------------

export function changeSign(x) {
  if (x === 0) return 0;
  return -x;
}

export function abs(x) {
  return x < 0 ? -x : x;
}

export function percent(base, value) {
  return base * (value / 100);
}

// ----------------- powers -----------------

export function powInt(base, exponent) {
  if (exponent === 0) return 1;

  let exp = exponent;
  let negative = exp < 0;
  if (negative) exp = -exp;

  let result = 1;
  let b = base;

  for (; exp > 0; exp = exp >> 1) {
    if (exp & 1) result *= b;
    b *= b;
  }

  return negative ? 1 / result : result;
}

export function square(x) {
  return x * x;
}

export function cube(x) {
  return x * x * x;
}

export function tenPow(x) {
  return pow(10, x);
}

export function inverse(x) {
  if (x === 0) {
    throw new Error('Division by zero');
  }
  return 1 / x;
}

// ----------------- roots -----------------

export function sqrt(x) {
  if (x < 0) throw new Error('Square root of negative number');
  if (x === 0) return 0;

  let guess = x > 1 ? x : 1;
  for (let i = 0; i < 50; i++) {
    guess = 0.5 * (guess + x / guess);
  }
  return guess;
}

export function cbrt(x) {
  if (x === 0) return 0;

  const negative = x < 0;
  const absX = negative ? -x : x;

  // Newton-Raphson for cube root
  let guess = absX > 1 ? absX : 1;
  for (let i = 0; i < 50; i++) {
    guess = (2 * guess + absX / (guess * guess)) / 3;
  }

  // snap to nearest integer if extremely close
  const rounded = roundInt(guess);
  if (abs(guess - rounded) < INT_EPS) {
    guess = rounded;
  }

  return negative ? -guess : guess;
}

export function root(base, degree) {
  // common shortcuts
  if (degree === 2) return sqrt(base);
  if (degree === 3) return cbrt(base);

  if (degree === 0) throw new Error('Zero degree root is undefined');

  // degree must be an integer (can be negative)
  if (degree !== (degree | 0)) {
    throw new Error('Root degree must be integer');
  }

  // negative degree: 1 / (positive-degree root)
  if (degree < 0) {
    const pos = root(base, -degree);
    return inverse(pos);
  }

  if (base === 0) {
    return 0;
  }

  // degree > 0 from here

  if (base < 0 && degree % 2 === 0) {
    throw new Error('Even root of negative number');
  }

  if (base < 0) {
    // odd degree, negative base
    return -pow(-base, 1 / degree);
  }

  return pow(base, 1 / degree);
}

// ----------------- factorial -----------------

export function factorial(n) {
  if (n < 0 || n !== (n | 0)) {
    throw new Error('Factorial only defined for non-negative integers');
  }

  let res = 1;
  for (let i = 2; i <= n; i++) {
    res *= i;
  }
  return res;
}

// ----------------- ln / exp -----------------

export function ln(x) {
  if (x <= 0) throw new Error('Logarithm of non-positive number');

  let t = (x - 1) / (x + 1); // |t| < 1
  let tPower = t; // t^(2n+1)
  let sum = 0;
  let n = 0;

  while (n < 50) {
    const term = tPower / (2 * n + 1);
    sum += term;
    if (abs(term) < TERM_EPS) break;
    tPower *= t * t;
    n++;
  }
  return 2 * sum;
}

export function exp(x) {
  let term = 1; // x^0 / 0!
  let sum = 1;
  let n = 1;

  while (n < 50) {
    term = (term * x) / n;
    sum += term;
    if (abs(term) < TERM_EPS) break;
    n++;
  }

  // snap near-integers exactly (e.g., exp(0) = 1)
  const rounded = Math.round(sum);
  if (Math.abs(sum - rounded) < INT_EPS) {
    sum = rounded;
  }
  return sum;
}

// ----------------- general pow -----------------

export function pow(base, exponent) {
  // integer exponent -> exact powInt
  if (exponent === (exponent | 0)) {
    return powInt(base, exponent);
  }

  if (base <= 0) {
    throw new Error('Non-integer exponent with non-positive base');
  }

  const logBase = ln(base);
  const exponentTimesLog = exponent * logBase;
  const result = exp(exponentTimesLog);

  // clean up floating-point noise for strict tests
  return roundToPrecision(result);
}
