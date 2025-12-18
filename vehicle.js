/**
 * @class Car
 * @description Represents a car that implements the Vehicle interface.
 */
var Car = /** @class */ (function () {
    /**
     * @constructor
     * @param {string} make - The make of the car.
     * @param {string} model - The model of the car.
     * @param {number} year - The manufacturing year of the car.
     */
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    /**
     * @method start
     * @description Starts the car's engine and logs a message to the console.
     * @returns {void}
     */
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Create an instance of the Car class
var myCar = new Car("Toyota", "Corolla", 2021);
// Call the start method on the instance
myCar.start();
// Log the car details to the console
console.log("My car is a ".concat(myCar.year, " ").concat(myCar.make, " ").concat(myCar.model, "."));
