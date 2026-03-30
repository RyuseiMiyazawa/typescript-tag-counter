import assert from "node:assert/strict";
import { countTags } from "../src/tagCounter.js";

assert.deepEqual(countTags(["ts", "kotlin", "ts"]), { ts: 2, kotlin: 1 });
console.log("OK");
