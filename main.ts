import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Drop a soft-boiled ajitama egg into the bowl and watch its jammy yolk melt into the broth, turning a humble packet of noodles into a silky, restaurant-grade ramen in minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
