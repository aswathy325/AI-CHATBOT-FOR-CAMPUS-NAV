const express = require("express");
const router = express.Router();
const Faculty = require("../models/faculty");

const { normalize } = require("../utils/textUtils");
const { detectIntent } = require("../utils/intentDetector");
const {
  extractSubject,
  extractDepartment,
  extractName
} = require("../utils/entityExtractor");

router.post("/", async (req, res) => {
  try {
    const message = normalize(req.body.message);
    const intent = detectIntent(message);

    // 1️⃣ HOD query
    if (intent === "HOD_QUERY") {
      const hod = await Faculty.findOne({
        designation: { $regex: "hod", $options: "i" }
      });

      if (!hod) return res.json({ reply: "HOD information not found." });

      return res.json({
        reply: `${hod.name} is the HOD of ${hod.department}`
      });
    }

    // 2️⃣ Subject query
    if (intent === "SUBJECT_QUERY") {
      const subject = extractSubject(message);
      if (!subject)
        return res.json({ reply: "Subject not recognized." });

      const faculty = await Faculty.findOne({
        subjects: { $regex: subject, $options: "i" }
      });

      if (!faculty)
        return res.json({ reply: "No faculty found for that subject." });

      return res.json({
        reply: `${faculty.name} teaches ${faculty.subjects}`
      });
    }

    // 3️⃣ Faculty details
    if (intent === "FACULTY_DETAILS") {
      const name = extractName(message);
      if (!name)
        return res.json({ reply: "Faculty name not detected." });

      const faculty = await Faculty.findOne({
        name: { $regex: name, $options: "i" }
      });

      if (!faculty)
        return res.json({ reply: "Faculty not found." });

      return res.json({
        reply: faculty
      });
    }

    // 🆕 4️⃣ DESIGNATION QUERY  (ADDED)
    if (intent === "DESIGNATION_QUERY") {
      const name = extractName(message);

      // If name is given → single faculty designation
      if (name) {
        const faculty = await Faculty.findOne({
          name: { $regex: name, $options: "i" }
        });

        if (!faculty)
          return res.json({ reply: "Faculty not found." });

        return res.json({
          reply: `${faculty.name} is working as ${faculty.designation} in the ${faculty.department} department.`
        });
      }

      // If name not given → list designations of all faculties
      const faculties = await Faculty.find({});
      return res.json({
        reply: faculties.map(f => ({
          name: f.name,
          designation: f.designation,
          department: f.department
        }))
      });
    }

    // 5️⃣ List faculty
    if (intent === "LIST_FACULTY") {
      const dept = extractDepartment(message);
      const query = dept ? { department: dept } : {};
      const faculties = await Faculty.find(query);

      if (!faculties.length)
        return res.json({ reply: "No faculty data found." });

      return res.json({ reply: faculties });
    }

    // 6️⃣ Count faculty
    if (intent === "COUNT_FACULTY") {
      const dept = extractDepartment(message);
      const count = await Faculty.countDocuments(
        dept ? { department: dept } : {}
      );

      return res.json({ reply: `Total faculties: ${count}` });
    }

    return res.json({
      reply: "Sorry, I couldn't understand your question."
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Chatbot failed" });
  }
});

module.exports = router;
