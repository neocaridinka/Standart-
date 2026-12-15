import {
    describe,
    expect,
    test,
} from 'vitest';

import {
    calculateDiscount,
    validateQuantity,
    getShippingCost,
} from '../src/shop-utils.js';


describe('getShippingCost', () => {
    test('returns 100 for total 999', () => {
        // Arrange
        const total = 999;

        // Act
        const result = getShippingCost(total);

        // Assert
        expect(result).toBe(100);
    });

    test('returns 0 for total 1000', () => {
        // Arrange
        const total = 1000;

        // Act
        const result = getShippingCost(total);

        // Assert
        expect(result).toBe(0);
    });

    test('throws error for negative total', () => {
        // Arrange
        const total = -1;

        // Act + Assert
        expect(() => getShippingCost(total))
            .toThrow('Total must be a non-negative number');
    });
});


describe('validateQuantity', () => {
    
    test.for([
        [0, false],
        [1, true],
        [2, true],
        [9, true],
        [10, true],
        [11, false],
        [1.5, false],
    ])('validateQuantity(%s) returns %s', ([quantity, expected]) => {
        // Arrange
        const input = quantity;

        // Act
        const result = validateQuantity(input);

        // Assert
        expect(result).toBe(expected);
    });
});



describe('calculateDiscount', () => { 

test('returns 100 for zero discount', () => {
    // Arrange
    const price = 100;
    const percent = 0;

    // Act
    const result = calculateDiscount(price, percent);

    // Assert
    expect(result).toBe(100);
});

test('returns 0 for 100% discount', () => {
    // Arrange
    const price = 100;
    const percent = 100;

    // Act
    const result = calculateDiscount(price, percent);

    // Assert
    expect(result).toBe(0);
});

test('throws error for negative price', () => {
    // Arrange
    const price = -10;
    const percent = 10;

    // Act + Assert
    expect(() => calculateDiscount(price, percent))
        .toThrow('Price must be a non-negative number');
});
    test(
        'returns 90 for price 100 and discount 10%',
        () => {
            // Arrange
            const price = 100;
            const percent = 10;

            // Act
            const result = calculateDiscount(
                price,
                percent
            );

            // Assert
            expect(result).toBe(90);
        }
    );
});