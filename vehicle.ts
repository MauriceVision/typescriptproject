/**
 * @interface Vehicle
 * @description Defines the structure for a vehicle with make, model, year, and a start method.
 */
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

/**
 * @class Car
 * @description Represents a car that implements the Vehicle interface.
 */
export class Car implements Vehicle {
  /**
   * @constructor
   * @param {string} make - The make of the car.
   * @param {string} model - The model of the car.
   * @param {number} year - The manufacturing year of the car.
   */
  constructor(public make: string, public model: string, public year: number) {}

  /**
   * @method start
   * @description Starts the car's engine and logs a message to the console.
   * @returns {void}
   */
  start(): string {
    // Return a string instead of directly writing to the DOM
    return "Car engine started";
  }
}
