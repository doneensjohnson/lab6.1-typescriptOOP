import {Product} from "./Product"
// import product = require("./Product");


export class PhysicalProduct extends Product{
//    class physicalProduct extends product{ 
    weight: number;

    constructor (sku: string, name: string, price: number, weight:number) {
        super (sku, name, price);
        this.weight = weight;

    }
    
    override getPriceWithTax(): number {
        return this.price * 1.10;
    }

    get formattedWeight (): string {
        return `${this.weight}kg`;
    }
     

    override displayDetails(): string {
        return `${this.sku} is for ${this.name} costs $${this.price} and has a weight of ${this.weight}`;
    }
}