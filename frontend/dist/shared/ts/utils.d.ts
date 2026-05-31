/** Format number to VND: 250000 → "250,000 VND" */
export declare function formatCurrency(value: number): string;
/** Format date string DD/MM/YYYY */
export declare function formatDate(dateStr: string): string;
/** Get today as DD/MM/YYYY */
export declare function todayFormatted(): string;
/** Validate email */
export declare function isValidEmail(email: string): boolean;
/** Validate phone (Vietnam: 10 digits starting with 0) */
export declare function isValidPhone(phone: string): boolean;
/** Get creator label based on category */
export declare function getCreatorLabel(category: string): string;
/** Get stock display info */
export declare function getStockDisplay(stock: number): {
    text: string;
    cssClass: string;
};
/** Get URL param */
export declare function getParam(key: string): string | null;
/** Navigate to a URL */
export declare function navigate(url: string): void;
//# sourceMappingURL=utils.d.ts.map