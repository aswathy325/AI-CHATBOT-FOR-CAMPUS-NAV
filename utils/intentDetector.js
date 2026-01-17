function detectIntent(message) {
  message = message.toLowerCase();

  // 🔢 Count queries
  if (/how many|count|number of/.test(message)) {
    return "COUNT_FACULTY";
  }

  // 🏫 HOD queries
  if (/hod|head of department/.test(message)) {
    return "HOD_QUERY";
  }

  // 📚 Subject → faculty queries
  if (/who teaches|who handles|teaches|handled by|subject/.test(message)) {
    return "SUBJECT_QUERY";
  }

  // 🎓 Designation queries
  if (/designation|post|role|position/.test(message)) {
    return "DESIGNATION_QUERY";
  }

  // 👤 Individual faculty details
  if (/details of|information about|tell me about/.test(message)) {
    return "FACULTY_DETAILS";
  }

  // 👥 List all faculties
  if (/all faculties|list faculties|faculty list/.test(message)) {
    return "LIST_FACULTY";
  }

  return "UNKNOWN";
}

module.exports = { detectIntent };
