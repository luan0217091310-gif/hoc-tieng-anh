import { first } from "./first.ts";
import { daily } from "./daily.ts";
import { work } from "./work.ts";
import { deep } from "./deep.ts";

export const episodes = [...first, ...daily, ...work, ...deep];
