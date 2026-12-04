// import { physicalProduct } from "./models/physicalProduct";
import {DigitalProduct} from "./models/DigitalProduct";
import {PhysicalProduct} from "./models/PhysicalProduct";

const television = new PhysicalProduct ("D0930", "television", 1200, 45);
const hulu = new DigitalProduct("J1129", "Hulu Download", 20, 25);

const products = [television, hulu];

for (const product of products) {
    console.log (product.displayDetails());
    console.log (`Final Price is $${product.getPriceWithTax()}`)
}