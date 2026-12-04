"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    sku;
    name;
    price;
    constructor(sku, name, price) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
    displayDetails() {
        return `${this.sku} is for ${this.name} and costs $${this.price}`;
    }
    getPriceWithTax() {
        return this.price * 1.1;
    }
}
exports.Product = Product;
// export class product
//# sourceMappingURL=Product.js.map