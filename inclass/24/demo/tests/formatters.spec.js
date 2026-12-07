// tests/formatters.spec.js
import { describe, expect, test, it } from 'vitest';
import { formatCurrency, pluralizeItem } from '../src/formatters';

describe('formatters', () => {
    it.each([
        { amount: 12.5, expected: '$12.50' },
        { amount: 42, expected: '$42.00' }
    ])('formats money for Canadian English readers', ({ amount, expected }) => {
        // Arrange
        // const amount = 12.5;
        // Act
        const result = formatCurrency(amount);
        // Assert
        expect(result).toBe(expected);
    });

    it('formats Euro money for Canadian English readers', () => {
        // Arrange
        let locale = 'en-CA', currency = 'EUR';
        // Act
        const result = formatCurrency(9.5, locale, currency);
        // Assert
        expect(result).toBe('€9.50'); // €
    });

    it('uses the singular word item for a count of 1', () => {
        // Arrange
        const count = 1;
        // Act
        const label = pluralizeItem(count);
        // Assert
        expect(label).toBe('1 item');
    });

    it('uses the plural word items for any other count', () => {
        // Arrange
        const counts = [0, 2, 10];
        // Act
        const labels = counts.map(pluralizeItem);
        // Assert
        expect(labels).toEqual(['0 items', '2 items', '10 items']);
    });
});
