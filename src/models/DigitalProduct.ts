import {Product} from "./Product";
// import Product = require("./Product");


export class DigitalProduct extends Product{
// class digitalProduct extends product {
    fileSize: number;

    constructor (sku: string, name: string, price: number, fileSize:number) {
        super (sku, name, price);
        this.fileSize = fileSize;
    }
        
        override getPriceWithTax(): number {
        return this.price;
    }

        get formattedFileSize (): string {
        return `${this.fileSize} megabytes`;
    }
     

    override displayDetails(): string {
        return `${this.sku} is for ${this.name} costs $${this.price} and has a file size of ${this.fileSize}`;
    }
}
