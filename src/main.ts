import { Product } from "./models/Product";
import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import { calculateTax } from "./utils/taxCalculator";

const physicalProduct = new PhysicalProduct(
    "P001",
    "Laptop",
    1000,
    2.5
);

const digitalProduct = new DigitalProduct(
    "D001",
    "E-Book",
    20,
    50
);

const products: Product[] = [
    physicalProduct,
    digitalProduct
];

for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Final Price: $${calculateTax(product).toFixed(2)}`);
    console.log("--------------------");
}