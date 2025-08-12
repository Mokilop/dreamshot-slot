import { GameResult } from "./slot";

export function getRandomInt(max: number) {
    return Math.floor(Math.random() * max);
}

export function sum(arr: number[]) {
    return arr.reduce((sum, num) => sum + num, 0);
}

function transpose(matrix: number[][]) {
    return matrix[0].map((col, i) => matrix.map((row) => row[i]));
}

export function formatGameResult(gameResult: GameResult) {
    const { grid, payout, positions } = gameResult;
    const formattedGrid = transpose(grid)
        .map((row) => row.join(" | "))
        .join("\n");
    const formattedPayout = `Line Payouts: ${payout.linePayouts.join(
        ", "
    )}, Total Payout: ${payout.total}`;
    const formattedPositions = `Positions: ${positions.join(", ")}`;

    return `${formattedGrid}\n${formattedPayout}\n${formattedPositions}`;
}
