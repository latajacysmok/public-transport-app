import { describe, it, expect } from "vitest";
import { Tram } from "../src/models/Tram";

describe("Tram", () => {

it("should reject a speed above 100 km/h", () => {
    const depot = {
        name: "Tram Depot A",
        street: "Chicken Dinner street"
    };

    expect(() => {
            new Tram("Tram 1", 101, depot, 3);
        }).toThrow();

  });

  it("should create a Tram with the given speed", () => {
    const depot = {
        name: "Tram Depot B",
        street: "Ha-Ha street"
    };

    const tram = new Tram("Tram 1", 100, depot, 2);

    expect(tram.maxSpeed).toBe(100);

  });

  it.each([0, 4, 1.5, -1, NaN])(
      "should reject invalid number of wagon value: %s",
      (value) => {

        const depot = {
            name: "Tram Depot C",
            street: "Frying Pan Alley"
        };


        expect(() => {
            new Tram("Tram 3", 99, depot, value);
        }).toThrow();
      });


      it.each([1, 2, 3])(
      "should create a tram with %s wagon(s)",
      (value) => {

        const depot = {
            name: "Tram Depot D",
            street: "Whip-Ma-Whop-Ma-Gate street"
        };


        const tram = new Tram("Tram 4", 99, depot, value);

        expect(tram.numberOfWagons).toBe(value);
      });

});