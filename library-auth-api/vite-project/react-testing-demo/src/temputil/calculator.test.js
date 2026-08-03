import { add, sub, mul, div } from "./calculator"

test('add should be 3', () => {
    expect(add(1, 2)).toBe(3);
});

test('sub should be -1', () => {
    expect(sub(1, 2)).toBe(-1);
});

test('mul should be 2', () => {
    expect(mul(1, 2)).toBe(2);
});

test('div should be 0.5', () => {
    expect(div(1, 2)).toBe(0.5);
});
