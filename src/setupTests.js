// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Suprimir warning de JSX transform obsoleto
const originalWarn = console.warn;
console.warn = (...args) => {
  if (args[0]?.includes?.('outdated JSX transform')) {
    return;
  }
  originalWarn.apply(console, args);
};
