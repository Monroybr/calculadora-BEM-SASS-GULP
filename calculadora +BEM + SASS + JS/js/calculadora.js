/**
 * Calculadora - JavaScript
 */

(function () {
  'use strict';

  const display = document.getElementById('display');
  const keypad = document.querySelector('.calculadora__keypad');

  let currentValue = '0';
  let previousValue = '';
  let operator = null;
  let shouldResetDisplay = false;

  // Símbolos para mostrar en pantalla (en lugar de * / etc.)
  const operatorSymbols = { '+': '+', '-': '−', '*': '×', '/': '/', '%': '%' };

  function getDisplayExpression() {
    if (operator && previousValue !== '') {
      const symbol = operatorSymbols[operator] || operator;
      // No mostrar 0 cuando acabas de elegir el operador
      if (currentValue === '0') {
        return previousValue + ' ' + symbol;
      }
      return previousValue + ' ' + symbol + ' ' + currentValue;
    }
    return currentValue;
  }

  function refreshDisplay() {
    const str = getDisplayExpression();
    display.textContent = str.length > 18 ? str.slice(0, 15) + '…' : str;
  }

  function updateDisplay(value) {
    const str = String(value);
    display.textContent = str.length > 12 ? Number(value).toExponential(6) : str;
  }

  function inputNumber(num) {
    if (shouldResetDisplay) {
      currentValue = num;
      shouldResetDisplay = false;
    } else {
      if (currentValue === '0' && num !== '.') {
        currentValue = num;
      } else {
        currentValue += num;
      }
    }
    refreshDisplay();
  }

  function inputDecimal() {
    if (shouldResetDisplay) {
      currentValue = '0.';
      shouldResetDisplay = false;
    } else if (!currentValue.includes('.')) {
      currentValue += '.';
    }
    refreshDisplay();
  }

  function setOperator(op) {
    if (operator !== null && !shouldResetDisplay) {
      calculate();
      return;
    }
    previousValue = currentValue;
    operator = op;
    currentValue = '0';
    shouldResetDisplay = true;
    refreshDisplay();
  }

  function calculate() {
    const prev = parseFloat(previousValue);
    const curr = parseFloat(currentValue);
    if (isNaN(prev) || isNaN(curr)) return;

    let result;
    switch (operator) {
      case '+':
        result = prev + curr;
        break;
      case '-':
        result = prev - curr;
        break;
      case '*':
        result = prev * curr;
        break;
      case '/':
        result = curr === 0 ? 'Error' : prev / curr;
        break;
      case '%':
        result = curr === 0 ? 'Error' : prev % curr;
        break;
      default:
        return;
    }

    if (result === 'Error') {
      currentValue = '0';
      previousValue = '';
      operator = null;
      updateDisplay('Error');
    } else {
      currentValue = String(result);
      previousValue = '';
      operator = null;
      updateDisplay(currentValue);
    }
    shouldResetDisplay = true;
  }

  function clearAll() {
    currentValue = '0';
    previousValue = '';
    operator = null;
    shouldResetDisplay = false;
    refreshDisplay();
  }

  function deleteLast() {
    if (shouldResetDisplay) return;
    currentValue = currentValue.slice(0, -1) || '0';
    refreshDisplay();
  }

  keypad.addEventListener('click', function (e) {
    const btn = e.target.closest('.calculadora__btn');
    if (!btn) return;

    const action = btn.getAttribute('data-action');
    const value = btn.getAttribute('data-value');

    switch (action) {
      case 'number':
        inputNumber(value);
        break;
      case 'decimal':
        inputDecimal();
        break;
      case 'operator':
        if (value) setOperator(value);
        break;
      case 'delete':
        deleteLast();
        break;
      case 'clear':
        clearAll();
        break;
      case 'equals':
        if (operator !== null) calculate();
        break;
    }
  });
})();
