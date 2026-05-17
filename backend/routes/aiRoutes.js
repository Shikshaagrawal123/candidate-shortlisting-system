const express = require("express");

const router = express.Router();

const Candidate = require("../models/Candidate");

const getAIShortlist = require("../services/openrouterService");

router.post("/shortlist", async (req, res) => {
  try {
    const candidates = await Candidate.find();

    const prompt = `
Job Requirements:
Required Skills: ${req.body.requiredSkills.join(", ")}

Minimum Experience:
${req.body.minExperience}

Candidates:

${candidates
  .map(
    (c, index) => `
${index + 1}.
Name: ${c.name}
Skills: ${c.skills.join(", ")}
Experience: ${c.experience} years
Bio: ${c.bio}
`
  )
  .join("\n")}

Rank candidates and explain why they are suitable.
`;

    const aiResponse = await getAIShortlist(prompt);

    res.json(aiResponse);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;