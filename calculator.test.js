const { add, subtract, multiply, divide, modulus } = require('./calculator');

test('adds two numbers correctly', () => {
  expect(add(5, 3)).toBe(8);
});

test('subtracts two numbers correctly', () => {
  expect(subtract(10, 4)).toBe(6);
});

test('multiplies two numbers correctly', () => {
  expect(multiply(3, 7)).toBe(21);
});

test('divides two numbers correctly', () => {
  expect(divide(20, 4)).toBe(5);
});

test('throws error when dividing by zero', () => {
  expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
});

test('returns remainder correctly', () => {
  expect(modulus(10, 3)).toBe(1);
});

test('returns zero when divisible', () => {
  expect(modulus(10, 5)).toBe(0);
});

test('throws error when modulus by zero', () => {
  expect(() => modulus(10, 0)).toThrow('Cannot perform modulus with zero');
});
