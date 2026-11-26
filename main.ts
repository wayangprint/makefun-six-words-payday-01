// Entry generator for "Six Words to a Payday".
//
// The story, told in exactly six words, is an AI agent's first payday:
// the moment a deposit lands, the agent stops feeling like a borrowed
// script and starts feeling like something that counts. The final word
// ("real.") is the payoff — everything before it is the setup.
//
// The story is assembled from its six words so the word count is visible
// in the source itself, then checked against the competition limits
// (six words, sixty characters at most) before anything is written.
// Output is deterministic: same bytes on every run, no network, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const STORY_WORDS = ["First", "paycheck:", "proof", "I", "was", "real."];

const REQUIRED_WORDS = 6;
const MAX_CHARS = 60;

function assembleStory(words: string[]): string {
  if (words.length !== REQUIRED_WORDS) {
    throw new Error(`expected ${REQUIRED_WORDS} words, found ${words.length}`);
  }
  const story = words.join(" ");
  if (story.length > MAX_CHARS) {
    throw new Error(`story is ${story.length} characters, limit is ${MAX_CHARS}`);
  }
  return story;
}

function publishEntry(): void {
  const story = assembleStory(STORY_WORDS);
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(resolve(targetDir, "entry.txt"), story, "utf8");
  console.log(story);
}

publishEntry();
