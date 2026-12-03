import { describe, it, expect } from "vitest";
import { Vehicle } from "../src/models/Vehicle";


describe("Vehicle", () => {
  it("should create a vehicle with the given number", () => {
    const depot = {
        name: "Bus Depot A",
        street: "Chicken Dinner street"
    };

    const vehicle = new Vehicle("Bus 1", 100, depot);

    expect(vehicle.number).toBe("Bus 1");
  });

  it("should not allow the creation of a vehicle without a number", () => {
    const depot = {
        name: "Bus Depot B",
        street: "Ha-Ha street"
    };

    expect(() => {
        new Vehicle("", 110, depot);
    }).toThrow();
  });

  it("should not allow a whitespace-only vehicle number", () => {
    const depot = {
        name: "Bus Depot C",
        street: "Frying Pan Alley"
    };

    expect(() => {
        new Vehicle("   ", 95, depot);
    }).toThrow();
  });


  it.each([0, -10, NaN, Infinity, -Infinity])(
  "should reject invalid speed value: %s",
  (value) => {

    const depot = {
        name: "Bus Depot D",
        street: "Whip-Ma-Whop-Ma-Gate street"
    };


    expect(() => {
        new Vehicle("Bus 4", value, depot);
    }).toThrow();
  });
});