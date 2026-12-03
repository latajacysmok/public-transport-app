import { describe, it, expect } from "vitest";
import { Bus } from "../src/models/Bus";
import { BusDepot } from "../src/models/BusDepot";

describe("Depot", () => {


    it("should add a new bus", () => {

        const busDepot = new BusDepot("Bus Depot B", "Ha-Ha street");
        const bus = new Bus("Bus 2", 120, busDepot, 20);

        // Add the bus to the depot and check if it was added successfully
        expect(busDepot.addVehicle(bus)).toBe("success");
        // Check if the vehicle count is updated correctly
        expect(busDepot.vehicleCount).toBe(1);
      });


      it("should not add a duplicate of bus", () => {

        const busDepot = new BusDepot("Bus Depot B", "Ha-Ha street");
        const bus = new Bus("Bus 2", 120, busDepot, 20);

        // Add the bus to the depot and check if it was added successfully
        expect(busDepot.addVehicle(bus)).toBe("success");
        // Try to add the same bus again and check if it returns "already_exists"
        expect(busDepot.addVehicle(bus)).toBe("already_exists");
        // Check if the vehicle count is still 1
        expect(busDepot.vehicleCount).toBe(1);
      });


      it("should not add a bus that belongs to another depot", () => {

        const busDepot1 = new BusDepot("Bus Depot B", "Ha-Ha street");
        const busDepot2 = new BusDepot("Bus Depot C", "Frying Pan Alley");
        const bus = new Bus("Bus 2", 120, busDepot1, 20);

        // Add the bus to the first depot and check if it was added successfully
        expect(busDepot1.addVehicle(bus)).toBe("success");
        // Check if the vehicle count is updated correctly
        expect(busDepot1.vehicleCount).toBe(1);
        // Try to add the same bus to the second depot and check if it returns "belongs_to_another_depot"
        expect(busDepot2.addVehicle(bus)).toBe("belongs_to_another_depot");
        // Check if the vehicle count of the second depot is still 0
        expect(busDepot2.vehicleCount).toBe(0);
      });


      it("should transfer a bus to another depot", () => {

        const busDepot1 = new BusDepot("Bus Depot B", "Ha-Ha street");
        const busDepot2 = new BusDepot("Bus Depot C", "Frying Pan Alley");
        const bus = new Bus("Bus 2", 120, busDepot1, 20);

        // Add the bus to the first depot and check if it was added successfully
        expect(busDepot1.addVehicle(bus)).toBe("success");
        // Check if the vehicle count is updated correctly
        expect(busDepot1.vehicleCount).toBe(1);
        // Transfer the bus to the second depot and check if it was transferred successfully
        expect(busDepot1.transferVehicle(bus, busDepot2)).toBe("success");
        // Check if the vehicle count of the first depot is now 0
        expect(busDepot1.vehicleCount).toBe(0);
        // Check if the vehicle count of the second depot is now 1
        expect(busDepot2.vehicleCount).toBe(1);
        // Check if the bus's depot is now the second depot
        expect(bus.depot).toBe(busDepot2);
      });


      it("should reject transferring a bus to the same depot", () => {

        const busDepot1 = new BusDepot("Bus Depot B", "Ha-Ha street");
        const bus = new Bus("Bus 2", 120, busDepot1, 20);

        // Add the bus to the depot and check if it was added successfully
        expect(busDepot1.addVehicle(bus)).toBe("success");
        // Check if the vehicle count is updated correctly
        expect(busDepot1.vehicleCount).toBe(1);
        // Transfer the bus to the same depot and check if it returns "already_exists"
        expect(busDepot1.transferVehicle(bus, busDepot1)).toBe("already_exists");
        // Check if the vehicle count of the first depot is now 1
        expect(busDepot1.vehicleCount).toBe(1);
        // Check if the bus's depot is now the first depot
        expect(bus.depot).toBe(busDepot1);
      });


      it("should reject transferring a bus that doesn't exist in the source depot", () => {

        const busDepot1 = new BusDepot("Bus Depot B", "Ha-Ha street");
        const busDepot2 = new BusDepot("Bus Depot C", "Frying Pan Alley");
        const bus = new Bus("Bus 2", 120, busDepot1, 20);


        // Transfer the not added bus to the another depot and check if it returns "not_found"
        expect(busDepot1.transferVehicle(bus, busDepot2)).toBe("not_found");
        // Check if the vehicle count of the first depot is 0
        expect(busDepot1.vehicleCount).toBe(0);
        // Check if the vehicle count of the second depot is now 0
        expect(busDepot2.vehicleCount).toBe(0);
        // Check if the bus's depot is still assigned to the first depot
        expect(bus.depot).toBe(busDepot1);
      });


      it("should reject transferring a bus from a different depot", () => {

        const sourceDepot = new BusDepot("Bus Depot B", "Ha-Ha street");
        const wrongSourceDepot = new BusDepot("Bus Depot C", "Frying Pan Alley");
        const targetDepot = new BusDepot("Bus Depot D", "Whip-Ma-Whop-Ma-Gate street");
        const bus = new Bus("Bus 2", 120, sourceDepot, 20);


        // Add the bus to the depot and check if it was added successfully
        expect(sourceDepot.addVehicle(bus)).toBe("success");
        // Check if the vehicle count is updated correctly
        expect(sourceDepot.vehicleCount).toBe(1);
        // Transfer the bus from second depot to the third depot and check if it returns "not_found"
        expect(wrongSourceDepot.transferVehicle(bus, targetDepot)).toBe("not_found");
        // Check if the vehicle count of the first depot is 1
        expect(sourceDepot.vehicleCount).toBe(1);
        // Check if the vehicle count of the second depot is now 0
        expect(wrongSourceDepot.vehicleCount).toBe(0);
        // Check if the vehicle count of the third depot is now 0
        expect(targetDepot.vehicleCount).toBe(0);
        // Check if the bus is still assigned to the first depot
        expect(bus.depot).toBe(sourceDepot);
      });


    it("should throw an exception when depot name is empty", () => {

        expect(() => new BusDepot("", "Ha-Ha street")).toThrow();
      });


    it("should throw an exception when depot name contains only whitespace", () => {

        expect(() => new BusDepot("   ", "Ha-Ha street")).toThrow();
      });


    it("should throw an exception when depot street is empty", () => {

        expect(() => new BusDepot("Bus Depot A", "")).toThrow();
      });


    it("should throw an exception when depot street contains only whitespace", () => {

        expect(() => new BusDepot("Bus Depot A", "   ")).toThrow();
      });


    it("should create a new depot with valid name and street", () => {
        const busDepot = new BusDepot("Bus Depot A", "Ha-Ha street");

        expect(busDepot.name).toBe("Bus Depot A");
        expect(busDepot.street).toBe("Ha-Ha street");
      });


    it("should throw an exception when depot name is set to empty", () => {
        const busDepot = new BusDepot("Bus Depot A", "Ha-Ha street");


        expect(() => {
            busDepot.name = "";
        }).toThrow();

        expect(busDepot.name).toBe("Bus Depot A");
    });


    it("should throw an exception when depot name is set to whitespace", () => {
        const busDepot = new BusDepot("Bus Depot A", "Ha-Ha street");


        expect(() => {
            busDepot.name = "   ";
        }).toThrow();

        expect(busDepot.name).toBe("Bus Depot A");
    });


    it("should throw an exception when depot street is set to empty", () => {
        const busDepot = new BusDepot("Bus Depot A", "Ha-Ha street");


        expect(() => {
            busDepot.street = "";
        }).toThrow();

        expect(busDepot.street).toBe("Ha-Ha street");
    });


    it("should throw an exception when depot street is set to whitespace", () => {
        const busDepot = new BusDepot("Bus Depot A", "Ha-Ha street");


        expect(() => {
            busDepot.street = "  ";
        }).toThrow();

        expect(busDepot.street).toBe("Ha-Ha street");
    });


    it("should reject transferring a bus from the same depot a second time", () => {

      const busDepot1 = new BusDepot("Bus Depot A", "Ha-Ha street")
      const busDepot2 = new BusDepot("Bus Depot B", "Whip-Ma-Whop-Ma-Gate street");
      const bus = new Bus("Bus 1", 110, busDepot1, 25);


      // Add the bus to the first depot and check if it was added successfully
      expect(busDepot1.addVehicle(bus)).toBe("success");
      // Transfer the bus to the another depot and check if it returns "success"
      expect(busDepot1.transferVehicle(bus, busDepot2)).toBe("success");
      // Check if the vehicle count of the first depot is 0
      expect(busDepot1.vehicleCount).toBe(0);
      // Check if the vehicle count of the second depot is 1
      expect(busDepot2.vehicleCount).toBe(1);
      // Check if the bus's depot is still assigned to the first depot
      expect(bus.depot).toBe(busDepot2);
      // Transfer again the bus from old depot to the again the same depot and check if it returns "not_found"
      expect(busDepot1.transferVehicle(bus, busDepot2)).toBe("not_found");
      // Check if the vehicle count of the first depot is 0
      expect(busDepot1.vehicleCount).toBe(0);
      // Check if the vehicle count of the second depot is 1
      expect(busDepot2.vehicleCount).toBe(1);
      // Check if the bus's depot is still assigned to the second depot
      expect(bus.depot).toBe(busDepot2);
    });


    it("should transfer a bus from depot A to depot B and back", () => {

      const busDepot1 = new BusDepot("Bus Depot A", "Ha-Ha street")
      const busDepot2 = new BusDepot("Bus Depot B", "Whip-Ma-Whop-Ma-Gate street");
      const bus = new Bus("Bus 1", 110, busDepot1, 25);


      // Add the bus to the first depot and check if it was added successfully
      expect(busDepot1.addVehicle(bus)).toBe("success");
      // Transfer the bus to the another depot and check if it returns "success"
      expect(busDepot1.transferVehicle(bus, busDepot2)).toBe("success");
      // Check if the vehicle count of the first depot is 0
      expect(busDepot1.vehicleCount).toBe(0);
      // Check if the vehicle count of the second depot is 1
      expect(busDepot2.vehicleCount).toBe(1);
      // Check if the bus's depot is still assigned to the first depot
      expect(bus.depot).toBe(busDepot2);
      // Transfer the bus back to the original depot and check if it returns "success"
      expect(busDepot2.transferVehicle(bus, busDepot1)).toBe("success");
      // Check if the vehicle count of the first depot is 1
      expect(busDepot1.vehicleCount).toBe(1);
      // Check if the vehicle count of the second depot is 0
      expect(busDepot2.vehicleCount).toBe(0);
      // Check if the bus's depot is still assigned to the first depot
      expect(bus.depot).toBe(busDepot1);
    });


    it("should transfer a bus to a depot that already contains another bus", () => {

      const busDepot1 = new BusDepot("Bus Depot A", "Ha-Ha street")
      const busDepot2 = new BusDepot("Bus Depot B", "Whip-Ma-Whop-Ma-Gate street");
      const bus1 = new Bus("Bus 1", 110, busDepot1, 25);
      const bus2 = new Bus("Bus 2", 100, busDepot2, 30);



      // Add the first bus to the first depot and check if it was added successfully
      expect(busDepot1.addVehicle(bus1)).toBe("success");
      // Add the second bus to the second depot and check if it was added successfully
      expect(busDepot2.addVehicle(bus2)).toBe("success");
      // Transfer the first bus to the another depot and check if it returns "success"
      expect(busDepot1.transferVehicle(bus1, busDepot2)).toBe("success");
      // Check if the vehicle count of the first depot is 0
      expect(busDepot1.vehicleCount).toBe(0);
      // Check if the vehicle count of the second depot is 2
      expect(busDepot2.vehicleCount).toBe(2);
      // Check if the first bus is still assigned to the second depot
      expect(bus1.depot).toBe(busDepot2);
      // Check if the second bus is still assigned to the second depot
      expect(bus2.depot).toBe(busDepot2);

      // Check if the vehicles info of the second depot contains both buses
      expect(busDepot2.getVehiclesInfo()).toContain(bus1.getInfo());
      expect(busDepot2.getVehiclesInfo()).toContain(bus2.getInfo());
    });
});