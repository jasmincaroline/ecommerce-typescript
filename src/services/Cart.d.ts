import { CartItem } from "../models/CartItem";
import { Product } from "../models/Product";
export declare class Cart {
    private items;
    addItem(product: Product, quantity: number): void;
    getTotalItems(): number;
    getFinalPrice(): number;
    getItems(): CartItem[];
}
//# sourceMappingURL=Cart.d.ts.map