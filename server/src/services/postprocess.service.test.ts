import assert from "node:assert/strict";
import test from "node:test";
import { postProcessHumanizedText, splitSentences } from "./postprocess.service";

test("sentence splitting keeps single line breaks as boundaries", () => {
  assert.deepEqual(splitSentences("Heading\n- First item.\n- Second item."), [
    "Heading",
    "- First item.",
    "- Second item.",
  ]);
});

test("burstiness processing does not merge sentence openings or alter names", () => {
  const text = "London grew. I went home. Apples are fresh. Oranges are ripe.";
  assert.equal(postProcessHumanizedText(text, { intensity: 2, seed: 1 }), text);
});

test("burstiness processing leaves inline series intact", () => {
  const text =
    "We bought apples, oranges, and bananas. The fruit was fresh. We ate it after lunch.";
  assert.equal(postProcessHumanizedText(text, { intensity: 2, seed: 1 }), text);
});

test("burstiness processing preserves single-newline list formatting", () => {
  const text = "Fruit list\n- Apples are fresh.\n- Oranges are ripe.";
  assert.equal(postProcessHumanizedText(text, { intensity: 2, seed: 1 }), text);
});

test("burstiness processing safely handles empty text", () => {
  assert.equal(postProcessHumanizedText("", { intensity: 2, seed: 1 }), "");
});
