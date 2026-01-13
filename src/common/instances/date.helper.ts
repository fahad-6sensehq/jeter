export class DateHelper {
    static isValidISODate(value?: string): boolean {
        if (!value) return false;
        const isoRegex = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(?:\.\d+)?(Z|([+-]\d{2}:\d{2})))?$/;
        if (!isoRegex.test(value)) return false;

        const date = new Date(value);
        return !isNaN(date.getTime());
    }

    static endDateGreaterThanStartDate(endDate: string, startDate: string): boolean {
        return endDate > startDate;
    }

    static endDateGreaterThanOrEqualStartDate(endDate: string, startDate: string): boolean {
        return endDate >= startDate;
    }

    static validDateRange(startDate: string, endDate: string): boolean {
        return (
            this.endDateGreaterThanOrEqualStartDate(endDate, startDate) &&
            this.isValidISODate(startDate) &&
            this.isValidISODate(endDate)
        );
    }

    static getShortMonth(date: string): string {
        return new Date(date).toLocaleString('en-US', { month: 'short' });
    }

    static getYear(date: string): string {
        return new Date(date).getFullYear().toString();
    }
}
