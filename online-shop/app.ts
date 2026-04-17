import { isInStock, formatOrder } from "./index.js";
import type { Product, Customer, Order } from "./types.js";

const sampleProduct: Product = {
    name: "Mechanical Keyboard",
    price: 150,
    stock: 10
};

const customer: Customer = {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com"
};

const order: Order = {
    status: "pending",
    customer: customer,
    items: [
        { product: sampleProduct, quantity: 2 }
    ]
};

console.log("Is product in stock?", isInStock(sampleProduct));
console.log(formatOrder(order));
