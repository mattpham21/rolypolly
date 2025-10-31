import { fuzz } from "fuzzball";

/**
 * Normalizes text for consistent comparison
 */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, "") // Remove punctuation
    .replace(/\s+/g, " "); // Normalize whitespace
}

/**
 * Finds the best match for input text from a list of existing responses
 * Returns the matched text or null if no close match found
 */
export function findBestMatch(
  input: string,
  existingResponses: string[],
  threshold: number = 85
): string | null {
  const normalizedInput = normalizeText(input);
  
  let bestMatch = null;
  let bestScore = 0;

  for (const response of existingResponses) {
    const normalizedResponse = normalizeText(response);
    const score = fuzz.ratio(normalizedInput, normalizedResponse);

    if (score > bestScore && score >= threshold) {
      bestScore = score;
      bestMatch = response;
    }
  }

  return bestMatch;
}

/**
 * Groups similar responses together using fuzzy matching
 */
export function groupSimilarResponses(
  responses: string[],
  threshold: number = 85
): Map<string, string[]> {
  const groups = new Map<string, string[]>();
  const processed = new Set<string>();

  for (const response of responses) {
    if (processed.has(response)) continue;

    const group: string[] = [response];
    processed.add(response);

    for (const other of responses) {
      if (processed.has(other)) continue;

      const score = fuzz.ratio(normalizeText(response), normalizeText(other));
      if (score >= threshold) {
        group.push(other);
        processed.add(other);
      }
    }

    // Use the most common variant or first one as the key
    groups.set(response, group);
  }

  return groups;
}

