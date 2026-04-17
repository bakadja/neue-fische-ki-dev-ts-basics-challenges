export function orderTotal(order) {
    return order.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
}
export function formatOrder(order) {
    return `Order for ${order.customer.name} (${order.customer.email}): ${order.items.map((item) => `${item.quantity} x ${item.product.name}`).join(", ")} - Total: ${orderTotal(order)}`;
}
export function isInStock(product) {
    return product.stock > 0;
}
