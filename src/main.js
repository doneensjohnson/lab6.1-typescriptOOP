"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// import { physicalProduct } from "./models/physicalProduct";
const DigitalProduct_1 = require("./models/DigitalProduct");
const PhysicalProduct_1 = require("./models/PhysicalProduct");
const television = new PhysicalProduct_1.PhysicalProduct("D0930", "television", 1200, 45);
const hulu = new DigitalProduct_1.DigitalProduct("J1129", "Hulu Download", 20, 25);
const products = [television, hulu];
for (const product of products) {
    console.log(product.displayDetails());
    console.log(`Final Price is $${product.getPriceWithTax()}`);
}
//# sourceMappingURL=main.js.map