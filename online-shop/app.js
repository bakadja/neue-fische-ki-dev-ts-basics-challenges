import { isInStock, formatOrder } from "./index.js";
const sampleProduct = {
    name: "Mechanical Keyboard",
    price: 150,
    stock: 10
};
const customer = {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com"
};
const order = {
    status: "pending",
    customer: customer,
    items: [
        { product: sampleProduct, quantity: 2 }
    ]
};
console.log("Is product in stock?", isInStock(sampleProduct));
console.log(formatOrder(order));
