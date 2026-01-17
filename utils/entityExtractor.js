function extractSubject(message) {
  const subjects = [
    "operating system",
    "operating systems",
    "artificial intelligence",
    "automata",
    "formal language",
    "os",
    "ai"
  ];

  return subjects.find(s => message.includes(s)) || null;
}

function extractDepartment(message) {
  if (message.includes("cse")) return "CSE";
  if (message.includes("ece")) return "ECE";
  if (message.includes("eee")) return "EEE";
  return null;
}

// ✅ IMPROVED PARTIAL NAME EXTRACTOR
function extractName(message) {
  // Remove common non-name words
  const cleaned = message
    .replace(/designation|details|who|information|about|of|dr|professor|faculty/gi, "")
    .trim();

  if (!cleaned) return null;

  // Return remaining words as name hint (partial/full)
  return cleaned;
}

module.exports = {
  extractSubject,
  extractDepartment,
  extractName
};
