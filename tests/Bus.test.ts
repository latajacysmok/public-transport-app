import { describe, it, expect } from "vitest";
import { Bus } from "../src/models/Bus";

describe("Bus", () => {

it("should reject a speed above 120 km/h", () => {
    const depot = {
        name: "Bus Depot A",
        street: "Chicken Dinner street"
    };

    expect(() => {
            new Bus("Bus 1", 121, depot, 20);
        }).toThrow();

  });


  it("should create a bus with the given speed", () => {
    const depot = {
        name: "Bus Depot B",
        street: "Ha-Ha street"
    };

    const bus = new Bus("Bus 2", 120, depot, 20);

    expect(bus.maxSpeed).toBe(120);

  });


  it.each([-1, NaN, Infinity, -Infinity])(
    "should reject invalid fuel consumption value: %s",
    (value) => {

      const depot = {
          name: "Bus Depot C",
          street: "Frying Pan Alley"
      };


      expect(() => {
          new Bus("Bus 3", 99, depot, value);
      }).toThrow();
    });


    it("should create a bus with the given fuel consumption", () => {
    const depot = {
        name: "Bus Depot D",
        street: "Whip-Ma-Whop-Ma-Gate street"
    };

    const bus = new Bus("Bus 4", 101, depot, 0);

    expect(bus.fuelConsumption).toBe(0);

  });

});