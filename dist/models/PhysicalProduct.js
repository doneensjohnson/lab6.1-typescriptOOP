"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicalProduct = void 0;
const Product_1 = require("./Product");
// import product = require("./Product");
class PhysicalProduct extends Product_1.Product {
    //    class physicalProduct extends product{ 
    weight;
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this.weight = weight;
    }
    getPriceWithTax() {
        return this.price * 1.10;
    }
    get formattedWeight() {
        return `${this.weight} kg`;
    }
    displayDetails() {
        return `${this.sku} is for ${this.name} costs $${this.price} and has a weight of ${this.weight}`;
    }
}
exports.PhysicalProduct = PhysicalProduct;
//# sourceMappingURL=PhysicalProduct.js.map