export interface IReel {
    spin(): { symbols: number[]; position: number };
}

export interface IPayoutCalculator {
    calculatePayout(
        grid: number[][],
        bet: number
    ): { linePayouts: number[]; total: number };
}
