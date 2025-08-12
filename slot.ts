import { IPayoutCalculator, IReel } from "./interfaces";
import { Payout } from "./payout-calculator";

export type GameResult = {
    grid: number[][];
    payout: Payout;
    positions: number[];
};

export class Slot {
    private reels: IReel[];
    private payoutCalculator: IPayoutCalculator;

    constructor(reels: IReel[], payoutCalculator: IPayoutCalculator) {
        this.reels = reels;
        this.payoutCalculator = payoutCalculator;
    }

    public spin(bet: number = 1) {
        const spinResults = this.reels.map((reel) => reel.spin());
        const grid = spinResults.map((result) => result.symbols);
        const positions = spinResults.map((result) => result.position);
        const payout = this.payoutCalculator.calculatePayout(grid, bet);
        return { grid, payout, positions };
    }
}
