import type { Configuration } from "./configuration";
import { PayoutCalculator } from "./payout-calculator";
import { Reel } from "./reel";
import { Slot } from "./slot";

export class SlotFactory {
    public static createSlot(config: Configuration) {
        const reels = config.reels.map(
            (symbols) => new Reel(config.rowsCount, symbols)
        );

        const payoutCalculator = new PayoutCalculator(
            config.symbols,
            config.lines
        );

        return new Slot(reels, payoutCalculator);
    }
}
