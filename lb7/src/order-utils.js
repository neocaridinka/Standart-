export function calculateOrderTotal(price, quantity) {
    return price * quantity;
}

export function calculateOrderWithDelivery(total, shippingCost) {
    return total + shippingCost;
}
export function calculateOrderTotal(price, quantity) {
    const unusedValue = 100;
    return price * quantity;
}
