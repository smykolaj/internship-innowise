export function changeSign(x) {
  return -x;
}

export function abs(x) {
  return x < 0 ? -x : x;
}

export function percent(base, value) {
  return base * (value / 100);
}

export function powInt(base, exponent) {
  if (exponent === 0) return 1;

  let exp = exponent;
  let negative = exp < 0;
  if (negative) exp = -exp;

  let result = 1;
  let b = base;

  // for loop version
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
  if (x === 0) return NaN;
  return 1 / x;
}

export function sqrt(x) {
  if (x < 0) return NaN;
  if (x === 0) return 0;

  let guess = x > 1 ? x : 1;
  for (let i = 0; i < 50; i++) {
    guess = 0.5 * (guess + x / guess);
  }
  return guess;
}

export function cbrt(x) {
  if (x < 0) return -pow(-x, 1 / 3);
  return pow(x, 1 / 3);
}

export function root(base, degree) {
  if (degree === 0) return NaN;

  // force degree to be an integer
  if (degree !== (degree | 0)) return NaN;

  if (base < 0 && degree % 2 !== 0) {
    return -pow(-base, 1 / degree);
  }
  if (base < 0 && degree % 2 === 0) {
    return NaN; // no real result
  }

  return pow(base, 1 / degree);
}

export function factorial(n) {
  if (n < 0 || n !== (n | 0)) return NaN;

  let res = 1;
  for (let i = 2; i <= n; i++) {
    res *= i;
  }
  return res;
}

//чесно хз
export function ln(x) {
  if (x <= 0) return NaN;
  let t = (x - 1) / (x + 1); // |t| < 1
  let tPower = t; // t^(2n+1), start with n=0 → t^1
  let sum = 0;
  let n = 0;
  const maxIterations = 50;
  const eps = 0.0000000001; // 1e-10

  while (n < maxIterations) {
    const term = tPower / (2 * n + 1);
    sum += term;
    if (abs(term) < eps) break;
    tPower *= t * t;
    n++;
  }
  return 2 * sum;
}

export function exp(x) {
  let term = 1; // x^0 / 0!
  let sum = 1;
  let n = 1;
  const maxIterations = 50;
  const eps = 0.0000000001;

  while (n < maxIterations) {
    term = (term * x) / n; // next term
    sum += term;
    if (abs(term) < eps) break;
    n++;
  }
  return sum;
}

export function pow(base, exponent) {
  if (exponent === (exponent | 0)) {
    return powInt(base, exponent);
  }

  if (base <= 0) {
    return NaN; // would be complex
  }

  const logBase = ln(base);
  if (logBase !== logBase) return NaN;

  const exponentTimesLog = exponent * logBase;
  return exp(exponentTimesLog);
}
