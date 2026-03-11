document.addEventListener("DOMContentLoaded", () => {
  const expressionEl = document.getElementById("expression");
  const resultEl = document.getElementById("result");

  let currentInput = "0";
  let previousInput = "";
  let operator = null;
  let shouldResetInput = false;
  let lastExpression = "";

  function updateDisplay() {
    resultEl.textContent = currentInput;
    expressionEl.textContent = lastExpression;

    if (currentInput.length > 10) {
      resultEl.classList.add("shrink");
    } else {
      resultEl.classList.remove("shrink");
    }
  }

  function formatNumber(num) {
    if (Number.isNaN(num) || !Number.isFinite(num)) {
      return "خطأ";
    }
    const str = String(num);
    if (str.length > 12) {
      return parseFloat(num.toPrecision(10)).toString();
    }
    return str;
  }

  function getOperatorSymbol(op) {
    const symbols = {
      add: "+",
      subtract: "−",
      multiply: "×",
      divide: "÷",
    };
    return symbols[op] || "";
  }

  function calculate(a, op, b) {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    switch (op) {
      case "add":
        return numA + numB;
      case "subtract":
        return numA - numB;
      case "multiply":
        return numA * numB;
      case "divide":
        if (numB === 0) return NaN;
        return numA / numB;
      default:
        return numB;
    }
  }

  function handleNumber(value) {
    if (shouldResetInput) {
      currentInput = value;
      shouldResetInput = false;
    } else {
      if (currentInput === "0" && value !== ".") {
        currentInput = value;
      } else {
        if (currentInput.length < 15) {
          currentInput += value;
        }
      }
    }
    updateDisplay();
  }

  function handleOperator(action) {
    if (operator && !shouldResetInput) {
      const result = calculate(previousInput, operator, currentInput);
      const formatted = formatNumber(result);
      lastExpression =
        previousInput +
        " " +
        getOperatorSymbol(operator) +
        " " +
        currentInput +
        " =";
      currentInput = formatted;
      previousInput = formatted;
    } else {
      previousInput = currentInput;
    }

    operator = action;
    lastExpression = previousInput + " " + getOperatorSymbol(action);
    shouldResetInput = true;
    updateDisplay();
  }

  function handleEquals() {
    if (operator === null || previousInput === "") return;

    const result = calculate(previousInput, operator, currentInput);
    const formatted = formatNumber(result);
    lastExpression =
      previousInput +
      " " +
      getOperatorSymbol(operator) +
      " " +
      currentInput +
      " =";
    currentInput = formatted;
    previousInput = "";
    operator = null;
    shouldResetInput = true;
    updateDisplay();
  }

  function handleClear() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldResetInput = false;
    lastExpression = "";
    updateDisplay();
  }

  function handleBackspace() {
    if (shouldResetInput) return;
    if (currentInput.length === 1 || (currentInput.length === 2 && currentInput[0] === "-")) {
      currentInput = "0";
    } else {
      currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
  }

  function handlePercent() {
    const num = parseFloat(currentInput);
    currentInput = formatNumber(num / 100);
    updateDisplay();
  }

  function handleDecimal() {
    if (shouldResetInput) {
      currentInput = "0.";
      shouldResetInput = false;
    } else if (!currentInput.includes(".")) {
      currentInput += ".";
    }
    updateDisplay();
  }

  function handleToggleSign() {
    if (currentInput === "0") return;
    if (currentInput.startsWith("-")) {
      currentInput = currentInput.slice(1);
    } else {
      currentInput = "-" + currentInput;
    }
    updateDisplay();
  }

  // Button click handler
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.value;
      const action = btn.dataset.action;

      if (value !== undefined) {
        handleNumber(value);
        return;
      }

      switch (action) {
        case "clear":
          handleClear();
          break;
        case "backspace":
          handleBackspace();
          break;
        case "percent":
          handlePercent();
          break;
        case "decimal":
          handleDecimal();
          break;
        case "toggle-sign":
          handleToggleSign();
          break;
        case "equals":
          handleEquals();
          break;
        case "add":
        case "subtract":
        case "multiply":
        case "divide":
          handleOperator(action);
          break;
      }
    });
  });

  // Keyboard support
  document.addEventListener("keydown", (e) => {
    e.preventDefault();
    const key = e.key;

    if (key >= "0" && key <= "9") {
      handleNumber(key);
    } else if (key === ".") {
      handleDecimal();
    } else if (key === "+") {
      handleOperator("add");
    } else if (key === "-") {
      handleOperator("subtract");
    } else if (key === "*") {
      handleOperator("multiply");
    } else if (key === "/") {
      handleOperator("divide");
    } else if (key === "Enter" || key === "=") {
      handleEquals();
    } else if (key === "Backspace") {
      handleBackspace();
    } else if (key === "Escape" || key === "c" || key === "C") {
      handleClear();
    } else if (key === "%") {
      handlePercent();
    }
  });

  updateDisplay();
});
