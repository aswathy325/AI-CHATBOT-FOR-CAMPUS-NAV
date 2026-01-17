function normalize(text) {
  return text
    .toLowerCase()
    .replace(/dr\.?/g, "")
    .replace(/[^a-z\s]/g, "")
    .trim();
}

module.exports = { normalize };
