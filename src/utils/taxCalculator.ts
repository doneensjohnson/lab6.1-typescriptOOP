import {Product} from "../models/Product"


// calculateTax()

export function calculateTax (product: Product): number {
    return product.getPriceWithTax();
}