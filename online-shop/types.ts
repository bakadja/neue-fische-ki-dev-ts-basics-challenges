export type Product = {
    readonly name: string;
    readonly price: number;
    readonly stock: number;
}
export type Category = {
    name: string;
    description?: string;
    products: Product[];
}

export type Customer = {
    id: string;
    name: string;
    email: string;
}

export type Order = {
    status: "pending" | "confirmed" | "shipped";
    customer: Customer;
    items: {
        product: Product;
        quantity: number;
    }[];
}
    