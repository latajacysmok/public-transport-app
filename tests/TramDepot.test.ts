import { describe, it, expect } from "vitest";
import { Tram } from "../src/models/Tram";
import { TramDepot } from "../src/models/TramDepot";

describe("TramDepot", () => {
    it("should calculate number of wagons correctly", () => {
        const tramDepot = new TramDepot("Tram Depot A", "Ha-Ha street");

        const tram1 = new Tram("Tram 1", 100, tramDepot, 2);
        const tram2 = new Tram("Tram 2", 90, tramDepot, 3);
        const tram3 = new Tram("Tram 3", 80, tramDepot, 1);

        // Add the trams to the depot and check if they were added successfully
        expect(tramDepot.addVehicle(tram1)).toBe("success");
        expect(tramDepot.addVehicle(tram2)).toBe("success");
        expect(tramDepot.addVehicle(tram3)).toBe("success");

        // Check if the vehicle count is 3
        expect(tramDepot.vehicleCount).toBe(3);

        // Check if the total number of wagons is calculated correctly
        expect(tramDepot.getTotalNumberOfWagons()).toBe(6);
        });


     it("should return zero wagons when the depot has no trams", () => {

        const tramDepot = new TramDepot("Tram Depot B", "Ha-Ha street");

        // Check if the vehicle count is 0
        expect(tramDepot.vehicleCount).toBe(0);

        // Check if the total number of wagons is equal to 0 when there are no vehicles
        expect(tramDepot.getTotalNumberOfWagons()).toBe(0);

    });


    it("should return one wagon when one tram has one wagon", () => {

        const tramDepot = new TramDepot("Tram Depot B", "Ha-Ha street");

        const tram = new Tram("Tram 1", 99, tramDepot, 1);

        // Add the trams to the depot and check if they were added successfully
        expect(tramDepot.addVehicle(tram)).toBe("success");

        // Check if the vehicle count is 1
        expect(tramDepot.vehicleCount).toBe(1);

        // Check if the total number of wagons is calculated correctly
        expect(tramDepot.getTotalNumberOfWagons()).toBe(1);

    });
});