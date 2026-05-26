const { lastDayOfMonth } = require('./lastDayOfMonth');

function getPreviousDate(m, d, y) {
    // If it's the first of the month, we need to go to the last day of the previous month
    if (d === 1) {
        if (m === 1) {
            // Jan 1st -> Dec 31st of previous year
            return { month: 12, day: 31, year: y - 1 };
        } else {
            // Roll back to the previous month's last day
            let prevMonth = m - 1;
            return { month: prevMonth, day: lastDayOfMonth(prevMonth, y), year: y };
        }
    } else {
        // Simple case: just subtract one day
        return { month: m, day: d - 1, year: y };
    }
}

module.exports = { getPreviousDate };// Here your code for the get previous date function goes
// you can refer to the getNextDate function and make minor changes