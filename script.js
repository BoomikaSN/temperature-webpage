document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("converter-form");
  const temperatureInput = document.getElementById("temperature-input");
  const fromUnitSelect = document.getElementById("from-unit");
  const toUnitSelect = document.getElementById("to-unit");
  const swapButton = document.querySelector(".swap-button");
  const errorMessage = document.getElementById("error-message");
  const resultPanel = document.getElementById("result-panel");
  const resultValue = document.getElementById("result-value");
  const resultDetail = document.getElementById("result-detail");

  function clearError() {
    errorMessage.textContent = "";
    errorMessage.classList.remove("error-message--visible");
    temperatureInput.classList.remove("form-input--error");
  }

  /**
   * Show an error 
   * @param {string} message  Text to display as error
   */
  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add("error-message--visible");
    temperatureInput.classList.add("form-input--error");
  }

  /**
   * @param {number} value
   * @param {string} fromUnit
   * @param {string} toUnit   
   * @returns {number} 
   */
  function convertTemperature(value, fromUnit, toUnit) {
    if (fromUnit === toUnit) {
      return value;
    }
    let kelvin;

    switch (fromUnit) {
      case "celsius":
        kelvin = value + 273.15;
        break;
      case "fahrenheit":
        kelvin = (value - 32) * (5 / 9) + 273.15;
        break;
      case "kelvin":
        kelvin = value;
        break;
      default:
        throw new Error("Unsupported fromUnit: " + fromUnit);
    }
    let result;

    switch (toUnit) {
      case "celsius":
        result = kelvin - 273.15;
        break;
      case "fahrenheit":
        result = (kelvin - 273.15) * (9 / 5) + 32;
        break;
      case "kelvin":
        result = kelvin;
        break;
      default:
        throw new Error("Unsupported toUnit: " + toUnit);
    }

    return result;
  }

  /**
   * @param {number} value
   * @returns {string}
   */
  function formatTemperature(value) {
    const fixed = value.toFixed(2);
    return fixed.replace(/\.0+$/, "").replace(/(\.\d*[1-9])0+$/, "$1");
  }
  const UNIT_LABELS = {
    celsius: "Celsius",
    fahrenheit: "Fahrenheit",
    kelvin: "Kelvin",
  };

  const UNIT_SYMBOLS = {
    celsius: "°C",
    fahrenheit: "°F",
    kelvin: "K",
  };

  /**
   * @param {number} inputValue
   * @param {number} convertedValue 
   * @param {string} fromUnit
   * @param {string} toUnit
   */
  function updateResult(inputValue, convertedValue, fromUnit, toUnit) {
    const formattedInput = formatTemperature(inputValue);
    const formattedOutput = formatTemperature(convertedValue);
    resultValue.textContent = `${formattedOutput} ${UNIT_SYMBOLS[toUnit]}`;
    resultDetail.textContent = `${formattedInput} ${UNIT_SYMBOLS[fromUnit]} = ${formattedOutput} ${UNIT_SYMBOLS[toUnit]}`;
    resultPanel.classList.remove("result-panel--active");
    void resultPanel.offsetWidth;
    resultPanel.classList.add("result-panel--active");
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    clearError();

    const rawValue = temperatureInput.value.trim();
    const fromUnit = fromUnitSelect.value;
    const toUnit = toUnitSelect.value;
    if (!rawValue) {
      showError("Please enter a temperature value.");
      resultValue.textContent = "—";
      resultDetail.textContent = "";
      return;
    }
  const numericValue = Number(rawValue);

    if (Number.isNaN(numericValue) || !Number.isFinite(numericValue)) {
      showError("Please enter a valid number (e.g. -10, 0, 25.5).");
      resultValue.textContent = "—";
      resultDetail.textContent = "";
      return;
    }

    try {
      const converted = convertTemperature(numericValue, fromUnit, toUnit);
      updateResult(numericValue, converted, fromUnit, toUnit);
      if (fromUnit === toUnit) {
        resultDetail.textContent += " (Same units selected, value remains unchanged.)";
      }
    } catch (error) {
      console.error(error);
      showError("Something went wrong while converting. Please try again.");
    }
  }
  function handleSwapUnits() {
    const oldFrom = fromUnitSelect.value;
    fromUnitSelect.value = toUnitSelect.value;
    toUnitSelect.value = oldFrom;
    const rawValue = temperatureInput.value.trim();
    if (rawValue !== "" && !Number.isNaN(Number(rawValue))) {
      form.dispatchEvent(new Event("submit"));
    }
  }

  function sanitizeInput() {
    const original = temperatureInput.value;
    const cleaned = original.replace(/[^\d.-]/g, "");
    if (cleaned !== original) {
      temperatureInput.value = cleaned;
    }
  }

  form.addEventListener("submit", handleFormSubmit);
  swapButton.addEventListener("click", handleSwapUnits);
  temperatureInput.addEventListener("input", sanitizeInput);
  fromUnitSelect.addEventListener("change", () => {
    if (temperatureInput.value.trim() !== "") {
      form.dispatchEvent(new Event("submit"));
    }
  });

  toUnitSelect.addEventListener("change", () => {
    if (temperatureInput.value.trim() !== "") {
      form.dispatchEvent(new Event("submit"));
    }
  });
});
