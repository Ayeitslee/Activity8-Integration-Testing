const { getPreviousDate } = require('../modules/getPreviousDate');

describe('getPreviousDate', () => {
    test('decrements day correctly', () => {
        expect(getPreviousDate(4, 17, 2026)).toEqual({ month: 4, day: 16, year: 2026 });
    });

    test('rolls back to previous month', () => {
        expect(getPreviousDate(5, 1, 2026)).toEqual({ month: 4, day: 30, year: 2026 });
    });

    test('rolls back to previous year (Jan 1)', () => {
        expect(getPreviousDate(1, 1, 2026)).toEqual({ month: 12, day: 31, year: 2025 });
    });
});