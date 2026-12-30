
const form = document.querySelector('form');
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const result = document.getElementById('result');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const a = Number(num1.value);
    const b = Number(num2.value);

    const buttonId = e.submitter.id;

    if (buttonId === "add") {
        result.textContent = `Result is: ${a + b}`;
    }
    else if (buttonId === "sub") {
        result.textContent = `Result is: ${a - b}`;
    }
    else if (buttonId === "mul") {
        result.textContent = `Result is: ${a * b}`;
    }
});
