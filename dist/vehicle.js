/**
 * @class Car
 * @description Represents a car that implements the Vehicle interface.
 */
export class Car {
    /**
     * @constructor
     * @param {string} make - The make of the car.
     * @param {string} model - The model of the car.
     * @param {number} year - The manufacturing year of the car.
     */
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    /**
     * @method start
     * @description Starts the car's engine and logs a message to the console.
     * @returns {void}
     */
    start() {
        // Return a string instead of directly writing to the DOM
        return "Car engine started";
    }
}
