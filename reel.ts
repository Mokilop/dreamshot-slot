import { IReel } from "./interfaces";
import { getRandomInt } from "./utils";

export class Reel implements IReel {
    private rowsCount: number;
    private symbols: number[];
    constructor(rowsCount: number, symbols: number[]) {
        this.rowsCount = rowsCount;
        this.symbols = symbols;
    }

    private getSymbols(position: number): number[] {
        return Array.from(
            { length: this.rowsCount },
            (_, i) => this.symbols[(position + i) % this.symbols.length]
        );
    }

    public spin() {
        const position = getRandomInt(this.symbols.length);
        const symbols = this.getSymbols(position);
        return { symbols, position };
    }
}
