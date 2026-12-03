import { describe, it, expect } from "vitest";
import { Bus } from "../src/models/Bus";
import { BusDepot } from "../src/models/BusDepot";

describe("BusDepot", () => {

    it("should calculate total fuel consumption correctly", () => {

        const busDepot = new BusDepot("Bus Depot B", "Ha-Ha street");

        const bus1 = new Bus("Bus 1", 120, busDepot, 20);
        const bus2 = new Bus("Bus 2", 120, busDepot, 30);
        const bus3 = new Bus("Bus 3", 120, busDepot, 40);

        // Add the buses to the depot and check if they were added successfully
        expect(busDepot.addVehicle(bus1)).toBe("success");
        expect(busDepot.addVehicle(bus2)).toBe("success");
        expect(busDepot.addVehicle(bus3)).toBe("success");

        // Check if the vehicle count is 3
        expect(busDepot.vehicleCount).toBe(3);

        // Check if the total fuel consumption is calculated correctly
        expect(busDepot.getTotalFuelConsumption()).toBe(90);

    });


    it("should return zero when the depot has no buses", () => {

        const busDepot = new BusDepot("Bus Depot B", "Ha-Ha street");

        // Check if the vehicle count is 0
        expect(busDepot.vehicleCount).toBe(0);

        // Check if the total fuel consumption is equal to 0 when there are no vehicles
        expect(busDepot.getTotalFuelConsumption()).toBe(0);

    });


    it("should return zero when all buses have zero fuel consumption", () => {

        const busDepot = new BusDepot("Bus Depot B", "Ha-Ha street");

        const bus1 = new Bus("Bus 1", 120, busDepot, 0);
        const bus2 = new Bus("Bus 2", 100, busDepot, 0);
        const bus3 = new Bus("Bus 3", 110, busDepot, 0);

        // Add the buses to the depot and check if they were added successfully
        expect(busDepot.addVehicle(bus1)).toBe("success");
        expect(busDepot.addVehicle(bus2)).toBe("success");
        expect(busDepot.addVehicle(bus3)).toBe("success");

        // Check if the vehicle count is 3
        expect(busDepot.vehicleCount).toBe(3);

        // Check if the total fuel consumption is calculated correctly
        expect(busDepot.getTotalFuelConsumption()).toBe(0);

    });

});