import { IPayoutCalculator } from "./interfaces";
import { sum } from "./utils";

export type Payout = {
    linePayouts: number[];
    total: number;
};

export class PayoutCalculator implements IPayoutCalculator {
    private symbols: Record<number, number[]>;
    private lines: number[][];

    constructor(symbols: Record<number, number[]>, lines: number[][]) {
        this.symbols = symbols;
        this.lines = lines;
    }

    private getLineSymbols(line: number[], grid: number[][]) {
        return line.map((v, i) => grid[i][v]);
    }

    private getLinePayout(line: number[], grid: number[][]) {
        const lineSymbols = this.getLineSymbols(line, grid);
        const symbolKeys = Object.keys(this.symbols).map(Number);
        const occurrences = symbolKeys.map(
            (key) => lineSymbols.filter((ls) => key === ls).length
        );
        const symbolPayouts = symbolKeys.map((v, i) =>
            occurrences[i] !== 0 ? this.symbols[v][occurrences[i] - 1] : 0
        );
        return sum(symbolPayouts);
    }

    public calculatePayout(grid: number[][], bet: number) {
        const linePayouts = this.lines.map(
            (line) => this.getLinePayout(line, grid) * bet
        );
        const total = sum(linePayouts);
        return { linePayouts, total };
    }
}
