import { Car } from './vehicle.js';
// Find the output element once and reuse it
const outputElement = document.getElementById('output');
function writeToOutput(message) {
    if (outputElement) {
        outputElement.innerHTML += `${message}<br>`;
    }
}
// Main application logic
if (outputElement) {
    const myCar = new Car("Toyota", "Corolla", 2021);
    const startMessage = myCar.start();
    writeToOutput(startMessage);
    writeToOutput(`My car is a ${myCar.year} ${myCar.make} ${myCar.model}.`);
}
else {
    console.error("Output element with ID 'output' was not found!");
}
