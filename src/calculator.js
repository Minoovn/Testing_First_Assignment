export function divide(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new TypeError('Both arguments must be numbers');
    }

    if (Number.isNaN(a) || Number.isNaN(b)) {
      throw new TypeError('Numbers cannot be NaN.');
    }

    if (b === 0) {
      throw new Error('Division by zero is not allowed.');
    }

    return a / b;
}


{/*
export function add(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Add expects two numerical values')
  }
  if (Number.isNaN(a) || Number.isNaN(b)) {
    throw new TypeError('Numbers cannot have Nan values')
  }
  if(a <0 || a > 10) {
    throw new RangeError('a must be between 0 and 10')
  }
  if(b <0 || b > 10) {
    throw new RangeError('b must be between 0 and 10')
  }
  return a + b
}  */}