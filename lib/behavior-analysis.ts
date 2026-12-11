export type SafeObservation = {
  id: string;
  date: string;
  category: string;
  behavior: string;
  antecedent: string;
  consequence: string;
  notes: string;
};

export type VerifiedPattern = {
  pattern: string;
  evidence: string[];
  confidence: "low" | "medium" | "high";
};

type VerbalBehavior = {
  action: string;
  word: string;
  independently: boolean;
};

// Convert text into a consistent format.
// Example:
// "Said HELP!" becomes "said help"
function normalizeBehavior(behavior: string): string {
  return behavior
    .toLowerCase()
    .replace(/[^\w\s'-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Extract a repeated verbal behavior.
function extractVerbalBehavior(behavior: string): VerbalBehavior | null {
  const match = behavior.match(
    /\b(?:(independently)\s+)?(said|says|used|verbalized)\s+["']?([a-z][a-z'-]*)["']?/i,
  );

  if (!match) {
    return null;
  }

  return {
    action: match[2].toLowerCase(),
    word: match[3].toLowerCase(),
    independently: Boolean(match[1]),
  };
}

// Preserve the original observation as evidence.
function buildOriginalEvidence(observation: SafeObservation): string {
  const evidence = [
    `${observation.date} | ${observation.category}`,
    `Recorded behavior: ${observation.behavior}`,
  ];

  if (observation.antecedent) {
    evidence.push(`Antecedent: ${observation.antecedent}`);
  }

  if (observation.consequence) {
    evidence.push(`Consequence: ${observation.consequence}`);
  }

  if (observation.notes) {
    evidence.push(`Notes: ${observation.notes}`);
  }

  return evidence.join("\n");
}

// Remove duplicate observation IDs.
function getDistinctObservations(
  observations: SafeObservation[],
): SafeObservation[] {
  return Array.from(
    new Map(
      observations.map((observation) => [observation.id, observation]),
    ).values(),
  );
}

// Require at least three observations across two dates.
function meetsPatternThreshold(observations: SafeObservation[]): boolean {
  const dates = new Set(observations.map((observation) => observation.date));

  return observations.length >= 3 && dates.size >= 2;
}

// Detect recurring verbal behaviors.
function detectVerbalPatterns(
  observations: SafeObservation[],
): VerifiedPattern[] {
  const groups = new Map<
    string,
    {
      category: string;
      action: string;
      word: string;
      independently: boolean;
      observations: SafeObservation[];
    }
  >();

  for (const observation of observations) {
    const extracted = extractVerbalBehavior(observation.behavior);

    if (!extracted) {
      continue;
    }

    const key = [
      observation.category,
      extracted.action,
      extracted.word,
      extracted.independently,
    ].join(":");

    const existing = groups.get(key);

    if (existing) {
      existing.observations.push(observation);
    } else {
      groups.set(key, {
        category: observation.category,
        ...extracted,
        observations: [observation],
      });
    }
  }

  const patterns: VerifiedPattern[] = [];

  for (const group of groups.values()) {
    const distinct = getDistinctObservations(group.observations);

    if (!meetsPatternThreshold(distinct)) {
      continue;
    }

    const actionDescriptions: Record<string, string> = {
      said: "said",
      says: "said",
      used: "used",
      verbalized: "verbalized",
    };

    const action = actionDescriptions[group.action] ?? group.action;

    const independence = group.independently ? " independently" : "";

    patterns.push({
      pattern:
        `Child${independence} ${action} ` +
        `"${group.word}" in ${group.category} ` +
        `across ${distinct.length} observations.`,
      evidence: distinct.map(buildOriginalEvidence),
      confidence: "low",
    });
  }

  return patterns;
}

// Detect recurring behaviors across all other categories.
//
// This version intentionally uses exact normalized text matching.
// It does not assume that two differently worded observations
// describe the same behavior.
function detectGeneralPatterns(
  observations: SafeObservation[],
): VerifiedPattern[] {
  const groups = new Map<
    string,
    {
      category: string;
      behavior: string;
      observations: SafeObservation[];
    }
  >();

  for (const observation of observations) {
    // Verbal patterns are handled separately.
    if (extractVerbalBehavior(observation.behavior)) {
      continue;
    }

    const normalized = normalizeBehavior(observation.behavior);

    if (!normalized) {
      continue;
    }

    // Keep different categories separate.
    const key = `${observation.category}:${normalized}`;

    const existing = groups.get(key);

    if (existing) {
      existing.observations.push(observation);
    } else {
      groups.set(key, {
        category: observation.category,
        behavior: observation.behavior,
        observations: [observation],
      });
    }
  }

  const patterns: VerifiedPattern[] = [];

  for (const group of groups.values()) {
    const distinct = getDistinctObservations(group.observations);

    if (!meetsPatternThreshold(distinct)) {
      continue;
    }

    patterns.push({
      pattern:
        `Repeated recorded behavior in ${group.category}: ` +
        `"${group.behavior}" across ${distinct.length} observations.`,
      evidence: distinct.map(buildOriginalEvidence),
      confidence: "low",
    });
  }

  return patterns;
}

// Main reusable function.
// Other parts of AutoSum can import this function.
export function detectBehaviorPatterns(
  observations: SafeObservation[],
): VerifiedPattern[] {
  const verbalPatterns = detectVerbalPatterns(observations);

  const generalPatterns = detectGeneralPatterns(observations);

  return [...verbalPatterns, ...generalPatterns];
}
