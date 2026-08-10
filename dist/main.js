"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const PhysicalProduct_1 = require("./models/PhysicalProduct");
const DigitalProduct_1 = require("./models/DigitalProduct");
const taxCalculator_1 = require("./utils/taxCalculator");
const physicalProduct = new PhysicalProduct_1.PhysicalProduct("P001", "Laptop", 1000, 2.5);
const digitalProduct = new DigitalProduct_1.DigitalProduct("D001", "E-Book", 20, 50);
const products = [
    physicalProduct,
    digitalProduct
];
for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Final Price: $${(0, taxCalculator_1.calculateTax)(product).toFixed(2)}`);
    console.log("--------------------");
}
