import { mkdirSync, writeFileSync } from "node:fs";
const line = "I keep things cool, remember every 2 a.m. snack, and will absolutely tell your dates about the expired yogurt \u2014 loyalty has limits.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
