import configuration from "./configuration";
import { SlotFactory } from "./slot-factory";
import { formatGameResult } from "./utils";

const slot = SlotFactory.createSlot(configuration);
const result = slot.spin();
console.log(formatGameResult(result));
