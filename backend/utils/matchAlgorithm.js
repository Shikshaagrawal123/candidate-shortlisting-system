const matchCandidates = (candidates, jobData) => {
  return candidates
    .map((candidate) => {
      const matchedSkills = candidate.skills.filter((skill) =>
        jobData.requiredSkills.includes(skill)
      );

      const skillMatch =
        (matchedSkills.length / jobData.requiredSkills.length) * 100;

      let experienceScore = 0;

      if (candidate.experience >= jobData.minExperience) {
        experienceScore = 20;
      }

      const totalScore = skillMatch + experienceScore;

      return {
        ...candidate._doc,
        matchedSkills,
        matchScore: totalScore,
      };
    })

    .sort((a, b) => b.matchScore - a.matchScore);
};

module.exports = matchCandidates;