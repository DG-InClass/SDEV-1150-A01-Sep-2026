// src/cart-calculator.js
export function calculateCartTotal(items, discountRate = 0) {
    // Guard clause - Checks the inputs for valid info
    if (discountRate < 0 || discountRate > 1) {
        throw new RangeError('Discount rate must be between 0 and 1.');
    }
    
    let total = 0;
    for(let index = 0; index < items.length; index++) {
        const price = items[index].price;
        const qty = items[index].quantity;
        total += price * qty;
    }
    total -= total * discountRate;
    return total;
}
