const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Update display
function updateDisplay() {
    display.value = currentInput || "0";
}

// Calculate result
function calculate() {
    try {
        let expression = currentInput
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-");

        currentInput = eval(expression).toString();
        updateDisplay();
    } catch {
        display.value = "Error";
        currentInput = "";
    }
}

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener("click", () => {

        // Get text or icon meaning
        let value = button.innerText.trim();

        // Detect icons
        if (button.querySelector(".fa-plus")) value = "+";
        if (button.querySelector(".fa-minus")) value = "−";
        if (button.querySelector(".fa-xmark")) value = "×";
        if (button.querySelector(".fa-divide")) value = "÷";
        if (button.querySelector(".fa-equals")) value = "=";
        if (button.querySelector(".fa-delete-left")) value = "DEL";
        if (button.querySelector(".fa-plus-minus")) value = "+/-";

        // Clear
        if (value === "C" || value === "AC") {
            currentInput = "";
        }

        // Delete
        else if (value === "DEL") {
            currentInput = currentInput.slice(0, -1);
        }

        // Equal
        else if (value === "=") {
            calculate();
            return;
        }

        // Plus / Minus
        else if (value === "+/-") {
            if (currentInput) {
                currentInput = (parseFloat(currentInput) * -1).toString();
            }
        }

        // Add values
        else {
            currentInput += value;
        }

        updateDisplay();
    });
});

// Keyboard support
document.addEventListener("keydown", (e) => {
    const key = e.key;

    // Numbers
    if (/[0-9]/.test(key)) {
        currentInput += key;
    }

    // Operators
    else if (key === "+") {
        currentInput += "+";
    }

    else if (key === "-") {
        currentInput += "−";
    }

    else if (key === "*") {
        currentInput += "×";
    }

    else if (key === "/") {
        currentInput += "÷";
    }

    else if (key === ".") {
        currentInput += ".";
    }

    // Enter
    else if (key === "Enter") {
        calculate();
        return;
    }

    // Backspace
    else if (key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
    }

    // Escape
    else if (key === "Escape") {
        currentInput = "";
    }

    updateDisplay();
});