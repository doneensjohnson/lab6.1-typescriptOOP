"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DigitalProduct = void 0;
const Product_1 = require("./Product");
// import Product = require("./Product");
class DigitalProduct extends Product_1.Product {
    // class digitalProduct extends product {
    fileSize;
    constructor(sku, name, price, fileSize) {
        super(sku, name, price);
        this.fileSize = fileSize;
    }
    getPriceWithTax() {
        return this.price;
    }
    get formattedFileSize() {
        return `${this.fileSize} megabytes`;
    }
    displayDetails() {
        return `${this.sku} is for ${this.name} costs $${this.price} and has a file size of ${this.fileSize}`;
    }
}
exports.DigitalProduct = DigitalProduct;
//# sourceMappingURL=DigitalProduct.js.map