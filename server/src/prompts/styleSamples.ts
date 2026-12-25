import type { Tone } from "../types/humanize.types";

/**
 * Optional, user-owned writing samples plus built-in baseline human cadence
 * anchors. Replace the PASTE_YOUR_OWN_WRITING_SAMPLE_* placeholders with short
 * passages you wrote yourself to match your personal voice.
 */
export const userStyleSamples = [
  "PASTE_YOUR_OWN_WRITING_SAMPLE_1_HERE",
  "PASTE_YOUR_OWN_WRITING_SAMPLE_2_HERE",
  "PASTE_YOUR_OWN_WRITING_SAMPLE_3_HERE",
].filter((sample) => !sample.startsWith("PASTE_YOUR_OWN_WRITING_SAMPLE_"));

export const defaultToneStyleSamples: Record<Tone, string[]> = {
  casual: [
    "Honestly, getting a dog flips your routine upside down before you notice it. You end up outside walking every day—even when you'd rather stay on the couch—and somehow work stress drops too. Cats mostly just do their own thing. A dog wants your time and patience.",
    "My old laptop still runs fine at a desk, though the battery gives up in under an hour. So I just keep a charger stuffed in my bag whenever I head out.",
  ],
  conversational: [
    "Living near a neighborhood library changes how you spend quiet afternoons. You can grab a book, get actual studying done without cafe noise, or just use the Wi-Fi for an hour. Plus, they run free workshops for kids and adults every week.",
    "Cooking at home saves money and lets you control what goes into your meals. Still, once a busy week hits, meal prep is usually the first habit to slip.",
  ],
  formal: [
    "The museum will close its west entrance on Monday for scheduled repairs. Visitors should enter through Pine Street instead, where doors stay open from 9 a.m. to 5 p.m.",
    "Because the dataset covers January through June 2025 only, seasonal shifts in the second half of the year do not show up in these totals.",
  ],
  academic: [
    "Solar arrays rely on semiconductor layers to turn daylight into usable current. That lowers utility demand and fossil-fuel reliance at once, though storage battery costs still give buyers pause. Regional incentives vary widely. Commercial sites gain an edge through sheer scale across warehouses and open utility land.",
    "In the survey of 420 adults across three districts, 64 percent used public transit at least weekly. Because sampling excluded outer suburbs, the figure may not hold across the wider region.",
  ],
};

export function getStyleSamplesForTone(tone: Tone): string[] {
  return userStyleSamples.length > 0 ? userStyleSamples : defaultToneStyleSamples[tone];
}
