// AI Analysis Mock Service

export const aiService = {
  /**
   * Analyzes evidence against predefined plausibility heuristics.
   * Mock implementation. It NEVER confirms corruption.
   */
  analyzeEvidence: async (evidenceUrl, projectData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Randomly simulate an AI mismatch if the evidence is suspicious
        const isMismatch = Math.random() > 0.4; // 60% chance of detecting a mismatch for testing

        if (isMismatch) {
          resolve({
            possibleMismatch: true,
            confidence: Math.floor(Math.random() * (95 - 75 + 1) + 75), // 75% to 95%
            reasons: [
              "Visible structure appears incomplete",
              "Evidence location appears inconsistent with project site",
              "Previous evidence differs from current context"
            ]
          });
        } else {
          resolve({
            possibleMismatch: false,
            confidence: Math.floor(Math.random() * (99 - 85 + 1) + 85),
            reasons: ["Evidence appears consistent with project requirements"]
          });
        }
      }, 1500); // simulate network delay
    });
  },

  /**
   * Checks if an image has been used elsewhere.
   */
  detectDuplicateEvidence: async (evidenceUrl) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock 10% chance of duplicate
        const isDuplicate = Math.random() > 0.9;
        resolve({
          isDuplicate,
          message: isDuplicate ? "Evidence requires additional verification." : "Evidence unique."
        });
      }, 800);
    });
  }
};
