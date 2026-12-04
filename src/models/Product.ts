export class Product {
  sku: string;
  name: string;
  price: number;

  constructor(sku: string, name: string, price: number) {
    this.sku = sku;
    this.name = name;
    this.price = price;
  }
  
  displayDetails(): string {
    return `${this.sku} is for ${this.name} and costs $${this.price}`;
  }

  getPriceWithTax(): number {
    return this.price * 1.1;
  }
}

// export class product
