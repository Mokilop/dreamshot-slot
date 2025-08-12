import configuration from "./configuration";
import { SlotFactory } from "./slot-factory";

const [iterations = 1000] = process.argv.slice(2).map(Number);

console.log(`Running simulation for ${iterations} iterations...`);
const startDate = new Date();

const slot = SlotFactory.createSlot(configuration);

let totalPayout = 0;

for (let i = 0; i < iterations; i++) {
    const result = slot.spin();
    totalPayout += result.payout.total;
}

const endDate = new Date();
const duration = (endDate.getTime() - startDate.getTime()) / 1000;

console.log("Average payout per spin:", totalPayout / iterations);
console.log("Time elapsed:", duration, "seconds");
