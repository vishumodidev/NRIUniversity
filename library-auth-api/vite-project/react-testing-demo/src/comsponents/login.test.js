import { validateLogin } from "./Login"

test("should be false when mail and password are empty", () => {
    expect(validateLogin("", "")).toBe(false);
});

test('Valida Login', () => {
    expect(validateLogin("test@gmail.com", "Password@123")).toBe(true);
});

test("Invalid Login", () => {
    expect(validateLogin("test@gmail.com", "password")).toBe(false);
    expect(validateLogin("test", "Password@123")).toBe(false);
    expect(validateLogin("test", "password")).toBe(false);
});